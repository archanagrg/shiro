import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { products as fallbackProducts } from '../assets/assets';
import { getHomeSections } from '../utils/homeSections';

const LatestCollection = () => {
    const { products, currency } = useContext(ShopContext);
    const sliderRef = useRef(null);
    const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const newDropItems = useMemo(() => {
        const hasLiveProducts = products && products.length > 0;
        const source = hasLiveProducts ? products : fallbackProducts;
        const { newDrops } = getHomeSections(source, 10);

        return newDrops.map((item) => ({
            ...item,
            isLive: hasLiveProducts,
        }));
    }, [products]);

    const updateScrollButtons = () => {
        const el = sliderRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    useEffect(() => {
        const frame = requestAnimationFrame(updateScrollButtons);
        window.addEventListener('resize', updateScrollButtons);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', updateScrollButtons);
        };
    }, [newDropItems]);

    const slideByCard = (direction) => {
        const el = sliderRef.current;
        if (!el) return;
        const firstCard = el.querySelector('article');
        const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.7;
        el.scrollBy({ left: direction * step * 2, behavior: 'smooth' });
    };

    const handlePointerDown = (e) => {
        if (e.button !== 0 || e.pointerType === 'touch') return;
        const el = sliderRef.current;
        if (!el) return;
        dragState.current = {
            isDown: true,
            startX: e.clientX,
            scrollLeft: el.scrollLeft,
            moved: false,
        };
    };

    const handlePointerMove = (e) => {
        if (!dragState.current.isDown) return;
        const el = sliderRef.current;
        if (!el) return;
        const deltaX = e.clientX - dragState.current.startX;
        if (Math.abs(deltaX) > 6) {
            dragState.current.moved = true;
        }
        el.scrollLeft = dragState.current.scrollLeft - deltaX;
    };

    const handlePointerUp = () => {
        dragState.current.isDown = false;
    };

    const handleCardClick = (e) => {
        if (dragState.current.moved) {
            e.preventDefault();
            dragState.current.moved = false;
        }
    };

    if (!newDropItems.length) {
        return null;
    }

    return (
        <section
            aria-label='New Drops'
            className='new-drops-section relative left-1/2 w-screen -translate-x-1/2 bg-[#000000] pt-12 sm:pt-16 pb-16 sm:pb-24 text-white'
        >
            {/* Header row: left-aligned crisp sans "New Drops" + minimal arrows */}
            <div className='flex items-center justify-between px-6 sm:px-[5vw] mb-5 sm:mb-7'>
                <h2 className='text-[26px] sm:text-[32px] lg:text-[36px] font-bold tracking-[-0.025em] leading-none text-white'>
                    New Drops
                </h2>

                <div className='flex items-center gap-2'>
                    <button
                        type='button'
                        onClick={() => slideByCard(-1)}
                        disabled={!canScrollLeft}
                        aria-label='Scroll new drops left'
                        className='flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-25'
                    >
                        <svg
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='1.75'
                            className='h-4 w-4'
                            aria-hidden='true'
                        >
                            <path d='M15 18l-6-6 6-6' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                    </button>
                    <button
                        type='button'
                        onClick={() => slideByCard(1)}
                        disabled={!canScrollRight}
                        aria-label='Scroll new drops right'
                        className='flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-25'
                    >
                        <svg
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='1.75'
                            className='h-4 w-4'
                            aria-hidden='true'
                        >
                            <path d='M9 18l6-6-6-6' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Clean horizontal scrolling row of white rounded-square cards */}
            <div
                ref={sliderRef}
                onScroll={updateScrollButtons}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className='flex gap-5 sm:gap-6 lg:gap-7 overflow-x-auto px-6 sm:px-[5vw] pb-2 select-none cursor-grab active:cursor-grabbing [scrollbar-width:none]'
            >
                {newDropItems.map((item) => {
                    const imageSrc = Array.isArray(item.image) ? item.image[0] : item.image;
                    const productUrl = item.isLive ? `/product/${item._id}` : '/collection';
                    const subtitle = [item.category, item.subCategory].filter(Boolean).join(' · ') || item.name;
                    const formattedPrice = Number(item.price || 0).toFixed(2);

                    return (
                        <article
                            key={item._id}
                            className='group w-[68vw] sm:w-[34vw] md:w-[27vw] lg:w-[21vw] max-w-[310px] shrink-0'
                        >
                            <Link
                                to={productUrl}
                                onClick={handleCardClick}
                                draggable={false}
                                className='block overflow-hidden rounded-[14px] bg-white aspect-square transition-transform duration-300 ease-out group-hover:-translate-y-1'
                            >
                                <img
                                    src={imageSrc}
                                    alt={item.name}
                                    draggable={false}
                                    className='h-full w-full object-contain p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-[1.04]'
                                />
                            </Link>

                            <div className='mt-3.5 text-left'>
                                <Link
                                    to={productUrl}
                                    onClick={handleCardClick}
                                    className='block truncate text-[15px] sm:text-[17px] font-semibold leading-snug tracking-[-0.015em] text-white transition-opacity group-hover:opacity-80'
                                >
                                    {item.name}
                                </Link>
                                <p className='mt-0.5 truncate text-[11px] sm:text-xs font-normal text-[#80888f]'>
                                    {subtitle}
                                </p>
                                <p className='mt-2 text-[14px] sm:text-[16px] font-semibold tracking-[-0.01em] text-white tabular-nums'>
                                    MRP : {currency} {formattedPrice}
                                </p>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
};

export default LatestCollection;
