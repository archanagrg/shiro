import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const NAV_LINKS = [
    { to: '/', label: 'HOME' },
    { to: '/collection', label: 'COLLECTION' },
    { to: '/about', label: 'ABOUT' },
    { to: '/contact', label: 'CONTACT' },
]

const Navbar = () => {
    const [visible, setVisible] = useState(false)
    const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContext)

    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems({})
    }

    return (
        <header className='sticky top-0 z-50 border-y border-white/[0.16] bg-gradient-to-b from-white/[0.14] via-white/[0.08] to-white/[0.05] backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_30px_rgba(0,0,0,0.45)]'>
            <div className='flex items-center justify-between px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] py-4'>
                <Link to='/' className='flex flex-col items-center leading-none shrink-0 group'>
                    <span className='font-display text-lg sm:text-xl font-black uppercase tracking-[0.22em] text-white group-hover:text-white/90 transition-colors'>
                        SHIRO
                    </span>
                    <span className='mt-1 flex items-center gap-1.5 text-[8px] sm:text-[9px] uppercase tracking-[0.26em] text-white/55'>
                        <span className='h-[1px] w-3 bg-[#ff1a1a]' />
                        Estd 2025
                        <span className='h-[1px] w-3 bg-[#ff1a1a]' />
                    </span>
                </Link>

                <ul className='hidden sm:flex items-center gap-7 lg:gap-9 text-[11px] lg:text-xs font-medium tracking-[0.16em] text-white/75'>
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) =>
                                `flex flex-col items-center gap-1 transition-colors hover:text-white ${
                                    isActive ? 'text-white' : ''
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <p>{link.label}</p>
                                    <hr
                                        className={`w-2/3 border-none h-[1.5px] bg-[#ff1a1a] transition-opacity ${
                                            isActive ? 'opacity-100 block' : 'opacity-0 hidden'
                                        }`}
                                    />
                                </>
                            )}
                        </NavLink>
                    ))}
                </ul>

                <div className='flex items-center gap-5 sm:gap-6'>
                    <button
                        type='button'
                        onClick={() => {
                            setShowSearch(true)
                            navigate('/collection')
                        }}
                        aria-label='Search products'
                        className='p-1 transition-opacity hover:opacity-70'
                    >
                        <img
                            src={assets.search_icon}
                            className='w-4 sm:w-[18px] brightness-0 invert'
                            alt=''
                        />
                    </button>

                    <div className='group relative'>
                        <button
                            type='button'
                            onClick={() => (token ? null : navigate('/login'))}
                            aria-label='Account'
                            className='flex items-center p-1 transition-opacity hover:opacity-70'
                        >
                            <img
                                className='w-4 sm:w-[18px] brightness-0 invert'
                                src={assets.profile_icon}
                                alt=''
                            />
                        </button>
                        {token && (
                            <div className='absolute right-0 hidden pt-3 group-hover:block dropdown-menu z-50'>
                                <div className='flex flex-col gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-black/75 backdrop-blur-2xl text-xs tracking-[0.04em] text-white/75 w-40 shadow-[0_18px_40px_rgba(0,0,0,0.65)]'>
                                    <p className='cursor-pointer hover:text-white transition-colors'>My Profile</p>
                                    <p
                                        onClick={() => navigate('/orders')}
                                        className='cursor-pointer hover:text-white transition-colors'
                                    >
                                        Orders
                                    </p>
                                    <hr className='border-white/10 my-0.5' />
                                    <p
                                        onClick={logout}
                                        className='cursor-pointer text-[#ff4d4d] hover:text-[#ff1a1a] transition-colors'
                                    >
                                        Logout
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    <Link to='/cart' className='relative p-1 transition-opacity hover:opacity-75' aria-label='Shopping cart'>
                        <img
                            src={assets.cart_icon}
                            className='w-4 sm:w-[18px] min-w-4 brightness-0 invert'
                            alt=''
                        />
                        <p className='absolute right-[-5px] bottom-[-4px] min-w-4 h-4 px-1 flex items-center justify-center bg-[#ff1a1a] text-white rounded-full text-[9px] font-semibold leading-none'>
                            {getCartCount()}
                        </p>
                    </Link>

                    <button
                        type='button'
                        onClick={() => setVisible(true)}
                        aria-label='Open menu'
                        className='sm:hidden p-1'
                    >
                        <img
                            src={assets.menu_icon}
                            className='w-5 brightness-0 invert'
                            alt=''
                        />
                    </button>
                </div>
            </div>

            {/* Sidebar menu for small screens */}
            <div
                className={`fixed inset-y-0 right-0 z-50 overflow-hidden bg-black/95 backdrop-blur-xl transition-all duration-300 ${
                    visible ? 'w-full' : 'w-0'
                }`}
            >
                <div className='flex flex-col text-white/80 h-full'>
                    <div
                        onClick={() => setVisible(false)}
                        className='flex items-center gap-3 px-6 py-5 border-b border-white/10 cursor-pointer hover:text-white'
                    >
                        <img className='h-3.5 rotate-180 brightness-0 invert' src={assets.dropdown_icon} alt='' />
                        <p className='text-xs uppercase tracking-[0.16em]'>Close</p>
                    </div>
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.to}
                            onClick={() => setVisible(false)}
                            className='py-4 px-6 border-b border-white/10 text-sm font-medium tracking-[0.16em] hover:text-white hover:bg-white/5 transition-colors'
                            to={link.to}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>
            </div>
        </header>
    )
}

export default Navbar
