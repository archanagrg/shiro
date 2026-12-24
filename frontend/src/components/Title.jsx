import React from 'react'

const Title = ({ text1, text2 }) => {
  return (
    <div className='inline-flex gap-3 items-center mb-3'>
      <p className='font-display uppercase tracking-[0.06em] text-[#8fa6b2]'>
        {text1}{' '}
        <span className='font-display text-white font-bold'>{text2}</span>
      </p>
      <p className='w-8 sm:w-12 h-[2px] bg-[#ff1a1a]'></p>
    </div>
  )
}

export default Title
