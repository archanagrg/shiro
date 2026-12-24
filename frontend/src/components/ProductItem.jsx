import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext)
  const imageSrc = Array.isArray(image) ? image[0] : image

  return (
    <Link
      className='group block text-white cursor-pointer'
      to={`/product/${id}`}
    >
      <div className='overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 transition-all duration-300 group-hover:border-white/35 group-hover:-translate-y-1'>
        <div className='overflow-hidden rounded-xl bg-white aspect-[4/5]'>
          <img
            className='h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105'
            src={imageSrc}
            alt={name}
          />
        </div>
      </div>
      <p className='pt-3 pb-1 text-sm font-medium text-white truncate group-hover:text-[#ff4d4d] transition-colors'>
        {name}
      </p>
      <p className='text-xs font-medium tracking-[0.04em] text-[#8fa6b2]'>
        {currency} {price}
      </p>
    </Link>
  )
}

export default ProductItem
