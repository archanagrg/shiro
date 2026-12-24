import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [currentState , setCurrentState]= useState ('Login'); 
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext)

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState ==='Sign Up') {

        const response = await axios.post(backendUrl + '/api/user/register', {name, email, password})
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token)
      
      }else{
        toast.error(response.data.message)
      }

    }else{

      const response = await axios.post(backendUrl + '/api/user/login', {email, password})
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token)
     
    }else{
      toast.error(response.data.message)
    }
    }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])





  return (
    <div className='relative flex items-center justify-center min-h-[72vh] py-12'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#0b4a61]/35 blur-[110px]'
      />

      <form
        onSubmit={onSubmitHandler}
        className='relative z-10 flex flex-col items-center w-full sm:max-w-md rounded-3xl border border-white/15 bg-white/[0.04] px-7 sm:px-10 py-10 backdrop-blur-lg gap-4 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)]'
      >
        <div className='inline-flex items-center gap-3 mb-3'>
          <p className='font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em]'>
            {currentState}
          </p>
          <hr className='border-none h-[2px] w-8 bg-[#ff1a1a]' />
        </div>

        {currentState === 'Login' ? null : (
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type='text'
            className='shiro-input w-full rounded-xl px-4 py-3 text-sm'
            placeholder='Name'
            required
          />
        )}
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type='email'
          className='shiro-input w-full rounded-xl px-4 py-3 text-sm'
          placeholder='Email'
          required
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type='password'
          className='shiro-input w-full rounded-xl px-4 py-3 text-sm'
          placeholder='Password'
          required
        />

        <div className='w-full flex justify-between text-xs text-[#8fa6b2] mt-1'>
          <p className='cursor-pointer hover:text-white transition-colors'>Forgot password?</p>
          {currentState === 'Login' ? (
            <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer text-white hover:text-[#ff1a1a] transition-colors'>
              Create an account
            </p>
          ) : (
            <p onClick={() => setCurrentState('Login')} className='cursor-pointer text-white hover:text-[#ff1a1a] transition-colors'>
              Login here
            </p>
          )}
        </div>

        <button className='shiro-primary-btn w-full py-3.5 mt-4 text-xs'>
          {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
    </div>
  )
}

export default Login
