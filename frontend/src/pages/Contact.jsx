import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div className='pb-10'>
      <div className='text-center text-2xl sm:text-3xl pt-12 pb-2'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center items-center md:flex-row gap-10 lg:gap-16 mb-24'>
        <div className='w-full md:max-w-[460px] overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-2 shrink-0'>
          <img className='w-full rounded-2xl object-cover' src={assets.contact_img} alt='SHIRO Store' />
        </div>

        <div className='flex flex-col justify-center items-start gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10 w-full md:max-w-md'>
          <div>
            <p className='font-display text-sm font-bold uppercase tracking-[0.12em] text-white'>
              Our Store
            </p>
            <p className='mt-2 text-sm text-[#8fa6b2] leading-relaxed'>
              Pokhara CivilMall <br /> Newroad, Pokhara, Nepal
            </p>
            <p className='mt-3 text-sm text-[#8fa6b2] leading-relaxed'>
              Tel: 061-555342 <br /> Email: shiro66@gmail.com
            </p>
          </div>

          <hr className='w-full border-white/10' />

          <div>
            <p className='font-display text-sm font-bold uppercase tracking-[0.12em] text-white'>
              Careers at SHIRO
            </p>
            <p className='mt-2 text-sm text-[#8fa6b2]'>
              Learn more about our creative team and open positions.
            </p>
          </div>

          <button
            type='button'
            className='shiro-pill-btn px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em]'
          >
            Explore Jobs
          </button>
        </div>
      </div>

      <NewsletterBox />
    </div>
  )
}

export default Contact
