"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Error() {
  return (
    <div className='mt-[15vh] w-full h-screen bg-gray-100'>
      {/* the container for the error image */}
      <div className='w-full h-[70vh] p-2 flex items-center justify-center'>
        <Image src='/error.jpg' alt='This is the error image' width={400} height={200} className='max-w-full min-h-full'/>
      </div>
      {/* the container to take me back to the home page safely */}
      <div className='w-full h-[15vh]  flex items-center justify-center'>
         {/* Putting a link to guide some back to the home page */}
            <Link href="/" className='px-6 py-4 rounded-4xl text-xl bg-red-500 text-white'>
            Return to the Home Page Safely
            </Link>
      </div>
      
    </div>
  )
}
