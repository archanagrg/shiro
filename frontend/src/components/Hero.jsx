import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import heroMountainsBg from '../assets/hero_mountains_bg.jpg';
import heroLookbook from '../assets/hero_lookbook.png';

const HERO_LINKS = [
    { label: 'New & Featured', to: '/collection' },
    { label: 'Streetwear', to: '/collection?category=Streetwear' },
    { label: 'Casual', to: '/collection?category=Casual' },
    { label: 'Trending', to: '/collection?category=Trending' },
];

// Number of simultaneous garment slots arranged around the concave 3D arc
const VISIBLE_SLOTS = 9;
// Speed in slots per second
const AUTO_SPEED = 0.22;
const WHEEL_PX_PER_SLOT = 220;
const WHEEL_PAUSE_MS = 1200;
const TSHIRT_REGEX = /\b(t[\s-]?shirts?|tees?)\b/i;

const isTshirt = (item) => {
    if (!item || typeof item.name !== 'string') return false;
    return TSHIRT_REGEX.test(item.name);
};

const cutoutCache = new Map();

/**
 * Removes pure/near-white studio backgrounds from flat-lay garment photos
 * via a fast edge-connected flood fill so clothes float freely over the sky.
 * Falls back safely to the original image if CORS blocks pixel access or
 * the image is not on a uniform white studio background.
 */
const useTransparentCutout = (src) => {
    const [cutoutUrl, setCutoutUrl] = useState(() => cutoutCache.get(src) || null);
    const [isCutout, setIsCutout] = useState(() => Boolean(cutoutCache.get(src)));

    useEffect(() => {
        if (!src) return undefined;
        if (cutoutCache.has(src)) {
            const cached = cutoutCache.get(src);
            setCutoutUrl(cached);
            setIsCutout(Boolean(cached));
            return undefined;
        }

        let cancelled = false;
        const img = new Image();
        img.crossOrigin = 'anonymous';

        img.onload = () => {
            if (cancelled) return;
            try {
                const maxDim = 420;
                const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
                const w = Math.max(1, Math.round(img.naturalWidth * scale));
                const h = Math.max(1, Math.round(img.naturalHeight * scale));

                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d', { willReadFrequently: true });
                ctx.drawImage(img, 0, 0, w, h);

                const imageData = ctx.getImageData(0, 0, w, h);
                const data = imageData.data;

                const isNearWhite = (idx) => {
                    const a = data[idx + 3];
                    if (a < 30) return true;
                    const r = data[idx];
                    const g = data[idx + 1];
                    const b = data[idx + 2];
                    const max = Math.max(r, g, b);
                    const min = Math.min(r, g, b);
                    return min >= 224 && max - min <= 22;
                };

                // Quick sanity check: only run flood fill if at least 3 of 4 corners are near-white
                const corners = [
                    0,
                    (w - 1) * 4,
                    (h - 1) * w * 4,
                    ((h - 1) * w + (w - 1)) * 4,
                ];
                const whiteCorners = corners.filter(isNearWhite).length;
                if (whiteCorners < 3) {
                    cutoutCache.set(src, null);
                    setIsCutout(false);
                    return;
                }

                // Already mostly transparent? Skip rewrite
                let transparentCount = 0;
                for (let i = 3; i < data.length; i += 16) {
                    if (data[i] < 20) transparentCount++;
                }
                if (transparentCount > (data.length / 16) * 0.25) {
                    cutoutCache.set(src, src);
                    setCutoutUrl(src);
                    setIsCutout(true);
                    return;
                }

                const visited = new Uint8Array(w * h);
                const stack = new Int32Array(w * h);
                let sp = 0;

                const pushIfBg = (x, y) => {
                    const p = y * w + x;
                    if (visited[p]) return;
                    if (isNearWhite(p * 4)) {
                        visited[p] = 1;
                        stack[sp++] = p;
                    }
                };

                for (let x = 0; x < w; x++) {
                    pushIfBg(x, 0);
                    pushIfBg(x, h - 1);
                }
                for (let y = 0; y < h; y++) {
                    pushIfBg(0, y);
                    pushIfBg(w - 1, y);
                }

                while (sp > 0) {
                    const p = stack[--sp];
                    const x = p % w;
                    const y = (p - x) / w;
                    if (x > 0) pushIfBg(x - 1, y);
                    if (x < w - 1) pushIfBg(x + 1, y);
                    if (y > 0) pushIfBg(x, y - 1);
                    if (y < h - 1) pushIfBg(x, y + 1);
                }

                // Make background transparent + feather 1px boundary for smooth edges
                for (let y = 0; y < h; y++) {
                    for (let x = 0; x < w; x++) {
                        const p = y * w + x;
                        const idx = p * 4;
                        if (visited[p]) {
                            data[idx + 3] = 0;
                        } else {
                            const nearBg =
                                (x > 0 && visited[p - 1]) ||
                                (x < w - 1 && visited[p + 1]) ||
                                (y > 0 && visited[p - w]) ||
                                (y < h - 1 && visited[p + w]);
                            if (nearBg) {
                                const min = Math.min(data[idx], data[idx + 1], data[idx + 2]);
                                if (min > 205) {
                                    data[idx + 3] = Math.round(
                                        Math.max(0, Math.min(255, ((242 - min) / 37) * 255))
                                    );
                                }
                            }
                        }
                    }
                }

                ctx.putImageData(imageData, 0, 0);
                const dataUrl = canvas.toDataURL('image/png');
                cutoutCache.set(src, dataUrl);
                if (!cancelled) {
                    setCutoutUrl(dataUrl);
                    setIsCutout(true);
                }
            } catch {
                cutoutCache.set(src, null);
                if (!cancelled) setIsCutout(false);
            }
        };

        img.onerror = () => {
            if (!cancelled) setIsCutout(false);
        };

        img.src = src;

        return () => {
            cancelled = true;
        };
    }, [src]);

    return { displaySrc: cutoutUrl || src, isCutout };
};

const ArcGarment = ({ item, slotOffset, currency, isDraggingRef }) => {
    const { displaySrc, isCutout } = useTransparentCutout(item.image);

    // Normalized offset across the visible arc (-1 = far left, 0 = center, +1 = far right)
    const halfSpan = (VISIBLE_SLOTS - 1) / 2;
    const u = slotOffset / halfSpan; // ~[-1.12, +1.12]
    const absU = Math.abs(u);

    // Smooth concave 3D amphitheater positioning matching the reference screenshot:
    // Center garment is small and facing straight ahead; outer garments swing forward,
    // scale up dramatically, tilt inward in 3D, and dip slightly lower toward the edges.
    const xVw = u * 44 + Math.sign(u) * Math.pow(absU, 1.9) * 14;
    const scale = 0.56 + Math.pow(absU, 1.75) * 0.96;
    const rotateY = -u * 42;
    const translateY = Math.pow(absU, 1.8) * 18;
    const zIndex = 10 + Math.round(absU * 20);
    const opacity = absU > 1.08 ? Math.max(0, 1 - (absU - 1.08) * 5) : 1;

    return (
        <Link
            to={item.to}
            draggable={false}
            onClick={(e) => {
                if (isDraggingRef.current) e.preventDefault();
            }}
            aria-label={`View ${item.name}`}
            style={{
                transform: `translate(-50%, -50%) translate3d(${xVw}vw, ${translateY}px, 0) rotateY(${rotateY}deg) scale(${scale})`,
                zIndex,
                opacity,
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
            }}
            className='group absolute top-1/2 left-1/2 block w-[150px] sm:w-[190px] lg:w-[225px] focus:outline-none'
        >
            <div className='relative aspect-[4/5] w-full flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-2'>
                <img
                    src={displaySrc}
                    alt={item.name}
                    draggable={false}
                    className={
                        isCutout
                            ? 'h-full w-full object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-out group-hover:scale-[1.06]'
                            : 'h-full w-full rounded-xl object-cover object-top shadow-[0_22px_36px_rgba(0,0,0,0.6)] ring-1 ring-white/20 transition-transform duration-300 ease-out group-hover:scale-[1.04]'
                    }
                />

                <div className='pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/75 px-3 py-1 text-center opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100'>
                    <span className='block max-w-[160px] truncate text-[10px] font-medium text-white'>
                        {item.name}
                    </span>
                    <span className='block text-[9px] text-white/75'>
                        {currency} {item.price}
                    </span>
                </div>
            </div>
        </Link>
    );
};

const Hero = () => {
    const { products, currency, loadingProducts } = useContext(ShopContext);
    const [phase, setPhase] = useState(0);
    const heroRef = useRef(null);
    const pausedRef = useRef(false);
    const wheelPauseUntilRef = useRef(0);
    const dragRef = useRef({ active: false, startX: 0, startPhase: 0, moved: false });
    const isDraggingRef = useRef(false);

    // Only live products are shown, so old bundled data never flashes on refresh
    const showcaseItems = useMemo(() => {
        return (products || [])
            .filter(isTshirt)
            .sort((a, b) => (b.date || 0) - (a.date || 0))
            .slice(0, 10)
            .map((item) => ({
                id: item._id,
                name: item.name,
                price: item.price,
                image: Array.isArray(item.image) ? item.image[0] : item.image,
                to: `/product/${item._id}`,
            }));
    }, [products]);

    useEffect(() => {
        let frameId;
        let lastTime = performance.now();

        const tick = (now) => {
            const dt = Math.min(0.05, (now - lastTime) / 1000);
            lastTime = now;

            if (
                !pausedRef.current &&
                !dragRef.current.active &&
                now >= wheelPauseUntilRef.current
            ) {
                setPhase((prev) => prev + dt * AUTO_SPEED);
            }
            frameId = requestAnimationFrame(tick);
        };

        frameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameId);
    }, []);

    useEffect(() => {
        const el = heroRef.current;
        if (!el) return undefined;

        const handleWheel = (e) => {
            const dx = e.deltaX;
            const dy = e.deltaY;
            const isShiftVertical = e.shiftKey && Math.abs(dy) > 0 && Math.abs(dx) === 0;
            const isHorizontal = Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 0;

            if (!isHorizontal && !isShiftVertical) return;

            e.preventDefault();

            let rawDelta = isShiftVertical ? dy : dx;
            if (e.deltaMode === 1) rawDelta *= 16;
            else if (e.deltaMode === 2) rawDelta *= window.innerWidth || 800;

            wheelPauseUntilRef.current = performance.now() + WHEEL_PAUSE_MS;
            setPhase((prev) => prev + rawDelta / WHEEL_PX_PER_SLOT);
        };

        el.addEventListener('wheel', handleWheel, { passive: false });
        return () => el.removeEventListener('wheel', handleWheel);
    }, []);

    const handlePointerDown = (e) => {
        dragRef.current = {
            active: true,
            startX: e.clientX,
            startPhase: phase,
            moved: false,
        };
        isDraggingRef.current = false;
    };

    const handlePointerMove = (e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.startX;
        if (Math.abs(dx) > 6) {
            dragRef.current.moved = true;
            isDraggingRef.current = true;
        }
        setPhase(dragRef.current.startPhase - dx / 220);
    };

    const handlePointerUp = () => {
        dragRef.current.active = false;
        setTimeout(() => {
            isDraggingRef.current = false;
        }, 60);
    };

    // Build the 9 visible slots orbiting smoothly across the concave arc
    const total = showcaseItems.length;
    const baseIndex = Math.floor(phase);
    const frac = phase - baseIndex;
    const half = Math.floor(VISIBLE_SLOTS / 2);

    const slots = total
        ? Array.from({ length: VISIBLE_SLOTS }, (_, i) => {
              const relativeSlot = i - half; // -4..+4
              const offset = relativeSlot - frac;
              const wrappedIndex = ((baseIndex + relativeSlot) % total + total) % total;
              return {
                  key: `${baseIndex + relativeSlot}-${showcaseItems[wrappedIndex].id}`,
                  item: showcaseItems[wrappedIndex],
                  offset,
              };
          })
        : [];

    return (
        <section
            ref={heroRef}
            className='relative left-1/2 w-screen -translate-x-1/2 overflow-hidden overscroll-x-none bg-[#000000] text-white'
        >
            {/* Snow-capped rocky mountains blended seamlessly into pure black */}
            <img
                src={heroMountainsBg}
                alt=''
                aria-hidden='true'
                style={{
                    maskImage: 'linear-gradient(to top, black 0%, black 42%, transparent 88%)',
                    WebkitMaskImage: 'linear-gradient(to top, black 0%, black 42%, transparent 88%)',
                }}
                className='pointer-events-none absolute inset-x-0 bottom-0 h-[56%] w-full object-cover object-bottom grayscale contrast-110 brightness-[0.8] mix-blend-lighten opacity-75 select-none'
            />

            {/* Soft outer luminous clouds flanking the mountain peaks */}
            <div
                aria-hidden='true'
                className='pointer-events-none absolute bottom-[14%] left-[9%] h-24 w-48 rounded-full bg-white/20 blur-[38px]'
            />
            <div
                aria-hidden='true'
                className='pointer-events-none absolute bottom-[17%] right-[11%] h-20 w-44 rounded-full bg-white/15 blur-[36px]'
            />

            {/* Subtle film grain texture */}
            <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay shiro-grain'
            />

            {/* Bottom pure black ground fade */}
            <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black via-black/75 to-transparent z-30'
            />

            {/* Foreground content stack */}
            <div className='relative z-10 flex min-h-[640px] sm:min-h-[700px] lg:h-[calc(100svh-73px)] lg:min-h-[680px] lg:max-h-[820px] flex-col justify-between pt-4 sm:pt-5'>
                {/* Upper hero block: micro-nav, wide title, pill CTA */}
                <div className='flex flex-col items-center px-4 text-center z-30'>
                    <nav
                        aria-label='Featured categories'
                        className='flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8'
                    >
                        {HERO_LINKS.map((link) => (
                            <Link
                                key={link.label}
                                to={link.to}
                                className='text-[11px] sm:text-xs font-medium tracking-[0.04em] text-white/90 transition-colors hover:text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.25)]'
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <h1 className='hero-wide-title mt-3 sm:mt-4 w-full text-center text-[clamp(1.7rem,6.1vw,5.25rem)] font-black uppercase leading-[0.95] tracking-[0.06em] text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.65)] sm:whitespace-nowrap'>
                        DESIRED. WORN
                    </h1>

                    <Link
                        to='/collection'
                        className='mt-3.5 sm:mt-4 inline-flex items-center justify-center rounded-full border border-white/95 bg-transparent px-6 sm:px-7 py-1.5 sm:py-2 text-xs sm:text-sm font-medium tracking-[0.03em] text-white backdrop-blur-[2px] transition-all duration-300 hover:bg-white hover:text-black'
                    >
                        New Arrival
                    </Link>
                </div>

                {/* Middle 3D concave arc floating clothes showcase */}
                <div
                    onMouseEnter={() => {
                        pausedRef.current = true;
                    }}
                    onMouseLeave={() => {
                        pausedRef.current = false;
                        dragRef.current.active = false;
                    }}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    style={{ perspective: '1050px' }}
                    className='relative z-20 w-full h-[215px] sm:h-[265px] lg:h-[300px] -mt-2 sm:-mt-4 cursor-grab active:cursor-grabbing select-none touch-pan-y overscroll-x-none overflow-visible'
                >
                    {loadingProducts && total === 0 && (
                        <div className='absolute inset-0 flex items-center justify-center gap-6 animate-pulse'>
                            {[1, 2, 3, 4, 5].map((n) => (
                                <div key={n} className='h-40 w-32 shrink-0 rounded-xl bg-white/10' />
                            ))}
                        </div>
                    )}
                    {slots.map(({ key, item, offset }) => (
                        <ArcGarment
                            key={key}
                            item={item}
                            slotOffset={offset}
                            currency={currency}
                            isDraggingRef={isDraggingRef}
                        />
                    ))}
                </div>

                {/* Bottom layered centerpiece: vivid red wordmark + lookbook cutout */}
                <div className='relative -mt-4 sm:-mt-8 flex h-[200px] sm:h-[250px] lg:h-[285px] w-full items-end justify-center overflow-hidden pointer-events-none'>
                    {/* Ambient crimson halo behind wordmark */}
                    <div
                        aria-hidden='true'
                        className='absolute bottom-[36%] left-1/2 h-20 w-[56vw] max-w-[600px] -translate-x-1/2 rounded-full bg-[#ff1a1a]/25 blur-3xl'
                    />

                    {/* Vivid scarlet SHIRO SPACE wordmark behind lookbook models */}
                    <div
                        aria-hidden='true'
                        className='hero-originals-wordmark absolute bottom-[44%] sm:bottom-[46%] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-center text-[clamp(2.6rem,7.2vw,6.2rem)] font-black uppercase leading-none tracking-[-0.04em] text-[#ff1a1a] drop-shadow-[0_0_26px_rgba(255,26,26,0.45)] select-none'
                    >
                        SHIRO SPACE
                    </div>

                    {/* Foreground lookbook models cutout */}
                    <img
                        src={heroLookbook}
                        alt='SHIRO SPACE lookbook'
                        draggable={false}
                        className='relative z-20 h-[98%] max-h-[285px] w-auto object-contain object-bottom drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)] select-none'
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;