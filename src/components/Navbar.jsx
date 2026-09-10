import React from 'react'
import {Rose, ShoppingBag, Heart} from "lucide-react"

const Navbar = () => {
  return (
    <nav className='w-full border-b border-[#eadfd5] bg-[#fffaf5]'>
        <div className="mx-auto flex w-full items-center justify-between px-10 py-4 lg:px-16 xl:px-20">
            {/* ---------------- Logo ----------------- */}
            <div className='flex items-center gap-2'>
                <Rose
                size={30}
                strokeWidth={1.8}
                className="text-[#c47f87]" />

                <span className='text-2xl font-semibold tracking-wide text-[#5c4638]'>
                    YarnBloom
                </span>
            </div>

            {/* --------------- Navigation Links ------------ */}
            <div className='hidden items-center gap-8 md:flex'>
                <a href="#"
                className='text-base font-medium text-[#5c4638] hover:text-[#c47f87]'>
                    Home
                </a>
                <a href="#"
                className='text-base font-medium text-[#5c4638] hover:text-[#c47f87]'>
                    Shop
                </a>
                <a href="#"
                className='text-base font-medium text-[#5c4638] hover:text-[#c47f87]'>
                    Learn
                </a>
                <a href="#"
                className='text-base font-medium text-[#5c4638] hover:text-[#c47f87]'>
                    Sell
                </a>
            </div>

            {/* ------------------- Actions ---------------------- */}
            <div className='flex items-center gap-4'>

                <button className='text-[#5c4638] transition hover:text-[#c47f87]'
                aria-label="Wishlist">
                    <Heart size={21} strokeWidth={1.8}/>
                </button>

                <button className='text-[#5c4638] transition hover:text-[#c47f87]'
                aria-label="Shopping bag">
                    <ShoppingBag size={21} strokeWidth={1.8}/>
                </button>

                <button className='rounded-full bg-[#c47f87] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#b56f77]'>
                    Login
                </button>

            </div>
        </div>
    </nav>
  )
}

export default Navbar
