"use client"
import { useMenuPopUp } from '@/app/context/MenuPopUpProvider';
import { Menu } from 'lucide-react';
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'


export default function Header() {
  const pathname = usePathname();
  const {setOpen} = useMenuPopUp();
  

 

  const allLinks = [
    {
      linkhref:"/",
      linkname:"Home"
    },
    {
      linkhref:"/about-us",
      linkname:"About Us"
    },
    {
      linkhref:"/services",
      linkname:"Services"
    },
    {
      linkhref:"/find-us",
      linkname:"Find Us"
    },
    {
      linkhref:"/contact-us",
      linkname:"Contact Us"
    },

  ]


  return (
     <header className='w-full h-[15vh] flex py-2 px-6 fixed top-0 items-center justify-between z-50 bg-white'>
        {/* The logo */}
        <div className='w-20 h-20 bg-green-600 flex items-center justify-center'>
          LOGO
        </div>
        {/* The company name */}
        <div className='w-40 h-20  flex items-center justify-center font-bold'>
          Steel Company
        </div>
        {/* The Menu Button */}
        <button onClick={()=>setOpen(true)} className='w-10 h-10 bg-black md:hidden text-white flex items-center justify-center rounded cursor-pointer'>
          <Menu/>
        </button>


        {/* The navigation bar/nav bar */}
        {/* This navigation bar will only appear only on medium screen upwards, inclusive of the large screen */}
        {/* By default it is hidden */}
        <div className='w-full  h-20 px-4 hidden md:flex items-center justify-between'>
          {
            allLinks.map((singleLink)=>(
               <Link href={singleLink.linkhref} key={singleLink.linkhref} className={`px-4 py-2 ${pathname===singleLink.linkhref?"bg-blue-400 text-white":""} rounded text-black`}>{singleLink.linkname}</Link>
            ))
          }


        </div>

      </header>
  )
}
