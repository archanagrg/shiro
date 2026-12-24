import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import axios from 'axios';

const Orders = () => {

  const{backendUrl, token, currency}= useContext(ShopContext);

  const [orderData, setOrderData]= useState([])

  const loadOrderData = async()=>{
    try {
      if (!token) {
        return null
        
      }

      const response = await axios.post(backendUrl + '/api/order/userorders', {}, {headers: {token}})
      if (response.data.success) {
        let allOrdersItem =[]
        response.data.orders.map((order)=>{
          order.items.map((item)=>{
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrdersItem.push(item)
          })

        })
        setOrderData(allOrdersItem.reverse());

        
      }


      
    } catch (error) {
      
    }
  }

  useEffect(()=>{
    loadOrderData()
  }, [token])


  return (
    <div className='pt-14 pb-16 min-h-[70vh]'>
      <div className='text-2xl sm:text-3xl mb-6'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      {orderData.length === 0 ? (
        <div className='rounded-2xl border border-white/10 bg-white/[0.03] py-16 px-6 text-center text-sm text-[#8fa6b2]'>
          No orders found yet.
        </div>
      ) : (
        <div className='flex flex-col gap-4'>
          {orderData.map((item, index) => (
            <div
              key={index}
              className='rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4'
            >
              <div className='flex items-start gap-5 text-sm'>
                <div className='w-16 sm:w-20 shrink-0 overflow-hidden rounded-xl bg-white p-1'>
                  <img className='w-full aspect-square object-cover rounded-lg' src={item.image[0]} alt={item.name} />
                </div>
                <div>
                  <p className='sm:text-base font-medium text-white'>{item.name}</p>
                  <div className='flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs sm:text-sm text-[#8fa6b2]'>
                    <p className='text-white font-medium'>{currency} {item.price}</p>
                    <p>Qty: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>
                  <p className='mt-1.5 text-xs text-[#8fa6b2]'>
                    Date: <span className='text-white/75'>{new Date(item.date).toDateString()}</span>
                  </p>
                  <p className='mt-0.5 text-xs text-[#8fa6b2]'>
                    Payment: <span className='text-white/75'>{item.paymentMethod}</span>
                  </p>
                </div>
              </div>

              <div className='md:w-1/2 flex items-center justify-between gap-4'>
                <div className='flex items-center gap-2'>
                  <p className='min-w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]'></p>
                  <p className='text-xs sm:text-sm font-medium text-white/90'>{item.status}</p>
                </div>
                <button
                  type='button'
                  onClick={loadOrderData}
                  className='shiro-pill-btn px-5 py-2 text-xs uppercase tracking-[0.08em]'
                >
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders
