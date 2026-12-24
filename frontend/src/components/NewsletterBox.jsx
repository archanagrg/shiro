import React from 'react'

const NewsletterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault()
  }

  return (
    <section className='relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#072634]/80 via-[#04141d] to-[#020a0f] px-6 sm:px-12 py-14 sm:py-20 my-10 text-center'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-24 left-1/2 h-56 w-[60%] -translate-x-1/2 rounded-full bg-[#0b4a61]/45 blur-[100px]'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -bottom-24 left-1/2 h-36 w-[40%] -translate-x-1/2 rounded-full bg-[#ff1a1a]/15 blur-[90px]'
      />

      <div className='relative z-10 max-w-2xl mx-auto'>
        <p className='text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff1a1a]'>
          Early Access
        </p>
        <h2 className='font-display mt-3 text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.04em] text-white'>
          Subscribe &amp; Get 20% Off
        </h2>
        <p className='mt-3 text-xs sm:text-sm text-[#8fa6b2] leading-relaxed'>
          Be the first to know about limited drops, private restocks, and midnight releases straight to your inbox.
        </p>

        <form
          onSubmit={onSubmitHandler}
          className='mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg mx-auto'
        >
          <input
            className='shiro-input flex-1 rounded-full px-5 py-3.5 text-sm'
            type='email'
            placeholder='Enter your email address'
            required
          />
          <button
            type='submit'
            className='shiro-primary-btn px-8 py-3.5 text-xs'
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}

export default NewsletterBox
