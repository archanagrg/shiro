import React from 'react'

const ExchangeIcon = () => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' className='w-9 h-9 mx-auto mb-5 text-white/90'>
    <path d='M3 12a9 9 0 0 1 15.36-6.36L21 8' />
    <path d='M21 3v5h-5' />
    <path d='M21 12a9 9 0 0 1-15.36 6.36L3 16' />
    <path d='M3 21v-5h5' />
  </svg>
)

const ShieldCheckIcon = () => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' className='w-9 h-9 mx-auto mb-5 text-white/90'>
    <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z' />
    <path d='m9 12 2 2 4-4' />
  </svg>
)

const SupportIcon = () => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' className='w-9 h-9 mx-auto mb-5 text-white/90'>
    <path d='M4 14v-2a8 8 0 0 1 16 0v2' />
    <path d='M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2Z' />
    <path d='M20 14a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2Z' />
    <path d='M19 16v1a3 3 0 0 1-3 3h-3' />
  </svg>
)

const POLICIES = [
  {
    index: '01',
    Icon: ExchangeIcon,
    title: 'Easy Exchange Policy',
    desc: 'Hassle-free exchanges designed around your rotation.',
  },
  {
    index: '02',
    Icon: ShieldCheckIcon,
    title: '2 Days Return Policy',
    desc: 'Quick and transparent 2-day return guarantee on every drop.',
  },
  {
    index: '03',
    Icon: SupportIcon,
    title: 'Dedicated Support',
    desc: 'Fast, responsive support from the SHIRO Originals team.',
  },
]

const OurPolicy = () => {
  return (
    <section className='py-14 sm:py-20'>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6'>
        {POLICIES.map(({ index, Icon, title, desc }) => (
          <div
            key={index}
            className='group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-10 text-center backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06]'
          >
            <span className='absolute top-4 right-5 text-[10px] font-semibold tracking-[0.18em] text-[#ff1a1a]/80'>
              {index}
            </span>
            <div className='transition-transform duration-300 group-hover:scale-110'>
              <Icon />
            </div>
            <p className='font-display text-sm font-bold uppercase tracking-[0.06em] text-white'>
              {title}
            </p>
            <p className='mt-2 text-xs sm:text-sm text-[#8fa6b2] leading-relaxed'>
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OurPolicy
