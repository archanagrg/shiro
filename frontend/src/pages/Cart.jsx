import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { assets } from '../assets/assets';
import { useParams } from 'react-router-dom';
import CartTotal from '../components/CartTotal';

const Cart = () => {

  const { products, cartItems, currency, updateQuantity, navigate } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);


  useEffect(() => {

    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item]

            })
          }

        }

      }
      setCartData(tempData);
    }

  }, [cartItems, products]);



  return (
    <div className='pt-14 pb-16 min-h-[70vh]'>
      <div className='text-2xl sm:text-3xl mb-6'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      {cartData.length === 0 ? (
        <div className='rounded-2xl border border-white/10 bg-white/[0.03] py-16 px-6 text-center'>
          <p className='text-sm text-[#8fa6b2]'>Your cart is currently empty.</p>
          <button
            type='button'
            onClick={() => navigate('/collection')}
            className='shiro-pill-btn mt-5 px-7 py-2.5 text-xs uppercase tracking-[0.1em]'
          >
            Explore Drops
          </button>
        </div>
      ) : (
        <div className='rounded-2xl border border-white/10 bg-white/[0.02] divide-y divide-white/10 overflow-hidden'>
          {cartData.map((item, index) => {
            const productData = products.find((product) => product._id === item._id)
            if (!productData) return null

            return (
              <div
                key={index}
                className='p-4 sm:p-5 text-white grid grid-cols-[4fr_1fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'
              >
                <div className='flex items-start gap-4 sm:gap-6'>
                  <div className='w-16 sm:w-20 shrink-0 overflow-hidden rounded-xl bg-white p-1'>
                    <img className='w-full aspect-square object-cover rounded-lg' src={productData.image[0]} alt={productData.name} />
                  </div>
                  <div>
                    <p className='text-xs sm:text-base font-medium text-white'>{productData.name}</p>
                    <div className='flex items-center gap-3 mt-2 text-xs sm:text-sm'>
                      <p className='text-[#8fa6b2]'>{currency} {productData.price}</p>
                      <p className='px-2.5 py-0.5 rounded-full border border-white/20 bg-white/[0.06] text-[11px] font-medium'>
                        {item.size}
                      </p>
                    </div>
                  </div>
                </div>

                <input
                  onChange={(e) =>
                    e.target.value === '' || e.target.value === '0'
                      ? null
                      : updateQuantity(item._id, item.size, Number(e.target.value))
                  }
                  className='shiro-input rounded-lg max-w-14 sm:max-w-20 px-2.5 py-1.5 text-sm text-center'
                  type='number'
                  min={1}
                  defaultValue={item.quantity}
                />

                <button
                  type='button'
                  onClick={() => updateQuantity(item._id, item.size, 0)}
                  aria-label='Remove item'
                  className='justify-self-end p-2 rounded-full hover:bg-[#ff1a1a]/15 transition-colors'
                >
                  <img className='w-4 brightness-0 invert opacity-75 hover:opacity-100' src={assets.bin_icon} alt='' />
                </button>
              </div>
            )
          })}
        </div>
      )}

      <div className='flex justify-end mt-12'>
        <div className='w-full sm:w-[440px]'>
          <CartTotal />
          <div className='w-full text-end'>
            <button
              type='button'
              onClick={() => navigate('/place-order')}
              className='shiro-primary-btn text-xs mt-6 px-9 py-3.5 w-full sm:w-auto'
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
