import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div className='pb-10'>
      <div className='text-2xl sm:text-3xl text-center pt-12 pb-2'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-10 lg:gap-16 items-center'>
        <div className='w-full md:max-w-[440px] overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-2 shrink-0'>
          <img className='w-full rounded-2xl object-cover' src={assets.about_img} alt='SHIRO Originals' />
        </div>
        <div className='flex flex-col justify-center gap-5 text-sm sm:text-base text-[#8fa6b2] leading-relaxed'>
          <p>
            At Shiro, fashion is more than clothing — it&apos;s identity carved in silhouette and contrast. Founded with a passion for craft, quality, and fearless individuality, Shiro delivers collections engineered for confidence and everyday movement.
          </p>
          <p>
            From bold midnight outerwear to clean everyday staples, every piece is designed to bridge trend-forward aesthetics with lasting wearability.
          </p>
          <b className='font-display text-sm sm:text-base uppercase tracking-[0.08em] text-white mt-2'>
            Our Mission
          </b>
          <p>
            To empower individuals to express themselves unapologetically — crafting elevated streetwear that celebrates creativity, authenticity, and bold presence.
          </p>
        </div>
      </div>

      <div className='text-xl sm:text-2xl py-6 mt-6'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-5 text-sm mb-20'>
        {[
          {
            title: 'Quality Assurance',
            copy: 'Every piece is crafted with heavyweight fabrics and sharp construction, ensuring durability, comfort, and silhouettes that last.',
          },
          {
            title: 'Convenience',
            copy: 'From effortless discovery to seamless checkout and fast delivery, SHIRO keeps every drop smooth from screen to street.',
          },
          {
            title: 'Dedicated Support',
            copy: 'Our community comes first. Responsive, personal support ensures every order feels effortless.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className='rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-10 flex flex-col gap-4 hover:border-white/30 transition-colors'
          >
            <b className='font-display text-sm uppercase tracking-[0.08em] text-white'>
              {item.title}
            </b>
            <p className='text-[#8fa6b2] leading-relaxed'>{item.copy}</p>
          </div>
        ))}
      </div>

      <NewsletterBox />
    </div>
  )
}

export default About
