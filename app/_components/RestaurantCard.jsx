import Image from 'next/image'
import Link from 'next/link'
import React from 'react'




function RestaurantCard({ res }) {
  return (
    <Link 
      href={`/restaurants/${res?.slug}`} 
      className='group mt-10 block hover:scale-105 cursor-pointer transition-all duration-300 ease-in-out'
    >
      <div className='bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100'>
        
        {/* Image Container with Overlay Effects */}
        <div className='relative overflow-hidden rounded-t-2xl'>
          <Image 
            className='w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500' 
            src={res?.banner?.url} 
            width={400} 
            height={400}
            alt={res?.name}
          />
          
          {/* Gradient Overlay */}
          <div className='absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
          
          {/* Category Badge */}
          <div className='absolute top-4 right-4'>
            <span className='bg-white/90 backdrop-blur-sm text-orange-600 px-3 py-1 rounded-full text-sm font-semibold shadow-lg'>
              {res?.category[0]?.name}
            </span>
          </div>
          
          {/* Favorite Icon */}
          <div className='absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
            <div className='w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors cursor-pointer'>
              <svg className='w-5 h-5 text-gray-600 hover:text-red-500 transition-colors' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' />
              </svg>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className='p-6'>
          {/* Restaurant Name */}
          <h2 className='text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-200 line-clamp-1'>
            {res?.name}
          </h2>
          
          {/* Info Row */}
          <div className='flex items-center justify-between'>
            
            {/* Left Side - Rating and Type */}
            <div className='flex items-center gap-3'>
              {/* Rating */}
              <div className='flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg'>
                <Image src="/star.png" width={16} height={16} alt="rating"/>
                <span className='text-green-700 font-semibold text-sm'>4.5</span>
              </div>
              
              {/* Restaurant Type */}
              <div className='flex items-center gap-1'>
                <div className='w-2 h-2 bg-orange-400 rounded-full'></div>
                <span className='text-gray-600 text-sm font-medium'>
                  {res?.restuarantType[0]}
                </span>
              </div>
            </div>
           
            {/* Right Side - Category with Icon */}
            <div className='flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-lg'>
              <svg className='w-4 h-4 text-orange-600' fill='currentColor' viewBox='0 0 20 20'>
                <path fillRule='evenodd' d='M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z' clipRule='evenodd' />
              </svg>
              <span className='text-orange-600 font-semibold text-sm'>
                {res?.category[0]?.name}
              </span>
            </div>
          </div>

          {/* Additional Info Row */}
          <div className='mt-4 flex items-center justify-between text-sm text-gray-500'>
            <div className='flex items-center gap-4'>
              {/* Delivery Time */}
              <div className='flex items-center gap-1'>
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
                </svg>
                <span>25-30 min</span>
              </div>
              
              {/* Delivery Fee */}
              <div className='flex items-center gap-1'>
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1' />
                </svg>
                <span>Free delivery</span>
              </div>
            </div>
            
            {/* Order Now Button */}
            <div className=' group-hover:opacity-100 transition-opacity duration-300'>
              <span className='bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors'>
                Order Now
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default RestaurantCard