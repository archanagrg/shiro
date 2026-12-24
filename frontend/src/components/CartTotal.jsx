import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext)
  const subtotal = getCartAmount()

  return (
    <div className='w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm'>
      <div className='text-xl sm:text-2xl'>
        <Title text1={'CART'} text2={'TOTAL'} />
      </div>
      <div className='flex flex-col gap-3 mt-4 text-sm text-[#8fa6b2]'>
        <div className='flex justify-between'>
          <p>Subtotal</p>
          <p className='text-white font-medium'>{currency} {subtotal}.00</p>
        </div>
        <hr className='border-white/10' />
        <div className='flex justify-between'>
          <p>Shipping Fee</p>
          <p className='text-white font-medium'>{currency} {delivery_fee}.00</p>
        </div>
        <hr className='border-white/10' />
        <div className='flex justify-between text-base pt-1'>
          <b className='text-white uppercase tracking-[0.06em]'>Total</b>
          <b className='text-white'>
            {currency} {subtotal === 0 ? 0 : subtotal + delivery_fee}.00
          </b>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
