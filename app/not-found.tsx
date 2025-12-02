import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className='mt-[15vh] w-full h-screen bg-blue-100'>
        {/* the container for the image */}
        <div className='w-full h-[55vh] md:h-[70vh] flex items-center justify-center p-2'>
            <Image src="/not-found-image.png" alt='This is the not found image' width={600} height={400} className='max-w-full min-h-1/2 md:min-h-full'/>
        </div>  
        {/* the container to guide someone safely back to the home page */}
        <div className='w-full h-[15vh] flex items-center justify-center'>
            {/* Putting a link to guide some back to the home page */}
            <Link href="/"  className='px-6 py-4 rounded-4xl text-xl bg-red-500 text-white'>
            Return to the Home Page
            </Link>

        </div>
    </div>
  )
}
