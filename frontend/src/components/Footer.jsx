import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className='relative overflow-hidden border-t border-white/10 bg-[#000000] text-white mt-20'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0b4a61]/20 to-transparent'
      />

      <div className='relative z-10 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pt-16 pb-10'>
        <div className='grid grid-cols-1 sm:grid-cols-[2.2fr_1fr_1fr] gap-12 text-sm'>
          <div>
            <Link to='/' className='inline-flex flex-col items-center leading-none mb-5 group'>
              <span className='font-display text-2xl font-black uppercase tracking-[0.22em] text-white'>
                SHIRO
              </span>
              <span className='mt-1.5 flex items-center gap-2 text-[9px] uppercase tracking-[0.28em] text-white/55'>
                <span className='h-[1px] w-4 bg-[#ff1a1a]' />
                Estd 2025
                <span className='h-[1px] w-4 bg-[#ff1a1a]' />
              </span>
            </Link>
            <p className='w-full md:w-3/4 text-[#8fa6b2] leading-relaxed'>
              Shiro is built for fearless silhouettes, midnight layers, and trend-forward streetwear designed to stand apart. Join the community and own every drop.
            </p>
            
          </div>

          <div>
            <p className='font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5'>
              Explore
            </p>
            <ul className='flex flex-col gap-2.5 text-[#8fa6b2]'>
              <li><Link to='/' className='hover:text-white transition-colors'>Home</Link></li>
              <li><Link to='/collection' className='hover:text-white transition-colors'>Collection</Link></li>
              <li><Link to='/about' className='hover:text-white transition-colors'>About Us</Link></li>
              <li><Link to='/contact' className='hover:text-white transition-colors'>Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className='font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-5'>
              Get In Touch
            </p>
            <ul className='flex flex-col gap-2.5 text-[#8fa6b2]'>
              <li>+977-9816669731</li>
              <li>shiro66@gmail.com</li>
              <li className='text-[#8fa6b2] text-xs mt-1'>Pokhara CivilMall, Nepal</li>
            </ul>
          </div>
        </div>

        <div className='mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45 tracking-[0.04em]'>
          <p>Copyright 2025 &copy; SHIRO Originals — All Rights Reserved.</p>
          <p className='uppercase tracking-[0.14em]'>Shiro Space</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
