import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import { toast } from 'react-toastify'
import axios from 'axios'


const PlaceOrder = () => {

  const[ method, setMethod]= useState('cod');
  const {navigate, backendUrl, token, cartItems, getCartAmount, setCartItems, delivery_fee, products}= useContext(ShopContext);

  const [ formData, setFormData]= useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler= (event)=>{
    const name = event.target.name;
    const value = event.target.value;

    setFormData(data => ({...data, [name]: value}))

  }

  const onSubmitHandler= async (event)=>{
    event.preventDefault()
    try {

      let orderItems =[]

      for( const items in cartItems){
        for(const item in cartItems[items]){
          if (cartItems[items][item]>0){
            const itemInfo = structuredClone(products.find(product => product._id === items))
            if(itemInfo){
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo)
            }
          }
        }
      }

      let orderData ={
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,

      }

      switch(method){

        //API Calls for COD
        case 'cod': 

          const response = await axios.post(backendUrl + '/api/order/place', orderData, {headers: {token}})
         
          if(response.data.success){
            
            setCartItems({})
            navigate('/orders')
          }else{
            toast.error(response.data.message)
          }
          break;
          default:
          break;
        }

              
      
    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col lg:flex-row justify-between gap-10 pt-10 pb-16 min-h-[75vh]'>
      {/* Left Side */}
      <div className='flex flex-col gap-4 w-full lg:max-w-[500px] rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 h-fit'>
        <div className='text-xl sm:text-2xl mb-2'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='firstName' value={formData.firstName} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='text' placeholder='First Name' />
          <input required onChange={onChangeHandler} name='lastName' value={formData.lastName} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='text' placeholder='Last Name' />
        </div>
        <input required onChange={onChangeHandler} name='email' value={formData.email} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='email' placeholder='Email Address' />
        <input required onChange={onChangeHandler} name='street' value={formData.street} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='text' placeholder='Street' />
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='city' value={formData.city} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='text' placeholder='City' />
          <input required onChange={onChangeHandler} name='state' value={formData.state} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='text' placeholder='State' />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='number' placeholder='Zipcode' />
          <input required onChange={onChangeHandler} name='country' value={formData.country} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='text' placeholder='Country' />
        </div>
        <input required onChange={onChangeHandler} name='phone' value={formData.phone} className='shiro-input rounded-lg py-2.5 px-3.5 w-full text-sm' type='number' placeholder='Phone' />
      </div>

      {/* Right Side */}
      <div className='flex-1 lg:max-w-[520px]'>
        <CartTotal />

        <div className='mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6'>
          <div className='text-lg sm:text-xl mb-3'>
            <Title text1={'PAYMENT'} text2={'METHOD'} />
          </div>
          <div className='flex gap-3 flex-col sm:flex-row mt-4'>
            <div
              onClick={() => setMethod('esewa')}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 cursor-pointer transition-colors ${
                method === 'esewa' ? 'border-[#ff1a1a] bg-white/[0.08]' : 'border-white/15 bg-white/[0.03] hover:border-white/35'
              }`}
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'esewa' ? 'border-[#ff1a1a] bg-[#ff1a1a]' : 'border-white/40'}`}></p>
              <span className='rounded bg-white px-2 py-0.5'>
                <img className='h-4' src={assets.stripe_logo} alt='Stripe' />
              </span>
            </div>

            <div
              onClick={() => setMethod('fonepay')}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 cursor-pointer transition-colors ${
                method === 'fonepay' ? 'border-[#ff1a1a] bg-white/[0.08]' : 'border-white/15 bg-white/[0.03] hover:border-white/35'
              }`}
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'fonepay' ? 'border-[#ff1a1a] bg-[#ff1a1a]' : 'border-white/40'}`}></p>
              <span className='rounded bg-white px-2 py-0.5'>
                <img className='h-4' src={assets.razorpay_logo} alt='Razorpay' />
              </span>
            </div>

            <div
              onClick={() => setMethod('cod')}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 cursor-pointer transition-colors ${
                method === 'cod' ? 'border-[#ff1a1a] bg-white/[0.08]' : 'border-white/15 bg-white/[0.03] hover:border-white/35'
              }`}
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'border-[#ff1a1a] bg-[#ff1a1a]' : 'border-white/40'}`}></p>
              <p className='text-white/90 text-xs font-semibold tracking-[0.06em] whitespace-nowrap'>CASH ON DELIVERY</p>
            </div>
          </div>

          <div className='w-full text-end mt-8'>
            <button type='submit' className='shiro-primary-btn px-12 py-3.5 text-xs w-full sm:w-auto'>
              Place Order
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
