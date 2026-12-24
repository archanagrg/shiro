import React from 'react';
import { Link } from 'react-router-dom';
import brandStoryBg from '../assets/brand_story_banner.jpg';

const BrandStoryBanner = () => {
    return (
        <section
            aria-label='Our Story'
            className='relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#eceae6] text-[#0a0a0a]'
        >
            {/* Full-bleed editorial background photo */}
            <img
                src={brandStoryBg}
                alt='SHIRO SPACE heavyweight hoodie overlooking mountain ridges'
                draggable={false}
                className='pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_20%] sm:object-[68%_22%] lg:object-[center_20%] select-none'
            />

            {/* Soft atmospheric wash on the left to keep copy crisp over the hills */}
            <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-0 bg-gradient-to-r from-[#eeece8]/92 via-[#eeece8]/68 to-transparent sm:from-[#eeece8]/55 sm:via-[#eeece8]/15 sm:to-transparent'
            />

            {/* Foreground content */}
            <div className='relative z-10 flex min-h-[420px] sm:min-h-[480px] lg:min-h-[560px] items-center px-6 sm:px-[5vw] py-14 sm:py-20'>
                <div className='max-w-[340px] sm:max-w-[440px] lg:max-w-[500px]'>
                    <p className='text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#2b2b2b]'>
                        Rooted In
                    </p>

                    <h2 className='mt-3 sm:mt-4 text-[clamp(2.35rem,4.9vw,4.1rem)] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-[#0a0a0a]'>
                        <span className='block'>People</span>
                        <span className='block'>Purpose</span>
                        <span className='block'>Progress</span>
                    </h2>

                    <p className='mt-5 sm:mt-6 max-w-[290px] sm:max-w-[320px] text-[13px] sm:text-[14px] font-normal leading-[1.6] text-[#45474a]'>
                        Crafted for those who move with intention — clean silhouettes,
                        heavyweight comfort, and quiet confidence for everyday life.
                    </p>

                    <Link
                        to='/about'
                        className='mt-6 sm:mt-7 inline-flex items-center justify-center bg-[#0d0d0d] px-7 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#ff1a1a]'
                    >
                        Our Story
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default BrandStoryBanner;
