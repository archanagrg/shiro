import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { useLocation } from 'react-router-dom'

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext)
  const [visible, setVisible] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setVisible(location.pathname.includes('collection'))
  }, [location])

  return showSearch && visible ? (
    <div className='border-b border-white/10 bg-[#04131c]/95 backdrop-blur-md text-center px-4'>
      <div className='inline-flex items-center justify-center w-full max-w-xl px-5 py-2.5 my-4 border border-white/20 rounded-full bg-white/[0.04] focus-within:border-white/55 transition-colors'>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 text-sm text-white placeholder:text-white/40 outline-none bg-transparent'
          type='text'
          placeholder='Search drops, jackets, pants...'
        />
        <img
          className='w-4 brightness-0 invert opacity-75'
          src={assets.search_icon}
          alt=''
        />
        <button
          type='button'
          onClick={() => setShowSearch(false)}
          aria-label='Close search'
          className='ml-3 p-1 hover:opacity-70 transition-opacity'
        >
          <img
            className='w-3 brightness-0 invert'
            src={assets.cross_icon}
            alt=''
          />
        </button>
      </div>
    </div>
  ) : null
}

export default SearchBar
