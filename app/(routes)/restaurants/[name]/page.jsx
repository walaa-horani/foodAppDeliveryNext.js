"use client"
import { UpdateCartContext } from '@/app/_components/_context/UpdateCartConetext';
import ReviewSection from '@/app/_components/ReviewSection';
import GlobalApi from '@/app/_utils/GlobalApi';
import { useUser } from '@clerk/nextjs';
import { Plus } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner';

function RestaurantDetails() {


  const {user} = useUser()
  const { cartItems, setCartItems } = useContext(UpdateCartContext)
    const { name } = useParams()
      const [restaurant, setRestaurant] = useState(null);
        const [loading, setLoading] = useState(true);

       

        useEffect(() => {
         if (!name) return;

         GlobalApi.restaurantDetails(name).then((resp)=>{
         setRestaurant(resp?.restaurant);
         setCartItems(!cartItems)
         setLoading(false);
         })
        },[name])

  if (loading) {
    return(
         <div className="flex justify-center items-center h-[60vh]">
      <div className="flex flex-col items-center space-y-4">
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        {/* Loading text */}
        <p className="text-gray-600 font-medium">Loading restaurant details...</p>
      </div>
    </div>
    )
  }
  if (!restaurant) return <p className="text-center mt-10 text-red-500">Restaurant not found</p>;


   const handleAddToCart = (item) => {
        const data = {
        email:user?.primaryEmailAddress?.emailAddress,
        productName:item?.name,
        productDescription:item?.description,
        price:item?.price,
        productImageId:item?.productImage?.id

        }
        GlobalApi.AddToCart(data).then((resp)=> {
          console.log(resp)
          toast.success("Item added to cart")
           setCartItems(prev => prev + 1)

        },(error)=> {
          console.error(error)
          toast.error("Failed to add item to cart")
        })

   }
  return (
    <div className='max-w-6xl mx-auto px-4 py-8'>
          {/* Banner */}

          {restaurant?.banner?.url && (
            <div className='relative w-full h-64 md:h-130 mb-6 rounded-lg overflow-hidden shadow-lg'>
                <Image  src={restaurant?.banner?.url} layout="fill" objectFit="cover" />
                {/* <div className='absolute inset-0 bg-black/30 flex items-end p-4 rounded-lg'>
                {restaurant?.name && <h2 className='text-white text-2xl font-bold'>{restaurant.name}</h2>}
                </div> */}
            </div>
          )}

          <div className='flex flex-col md:flex-row justify-between items-start mb-8'>
            <div className='space-y-2'>
            <p className='text-gray-700 font-medium'>
             <span className="font-bold">Address:</span> {restaurant.address}
            </p>

             <p className="text-gray-700 font-medium">
            <span className="font-bold">Type:</span>{" "}
            {restaurant.restuarantType?.map((type)=>(
               <span key={type} className="mr-2 text-gray-400">{type}</span>
            ))}
          </p>

         <p className="text-gray-700 font-medium">
            <span className="font-bold">Working Hours:</span> {restaurant.workingHours}
          </p>


            </div>
          </div>
            {/* Menu */}
            <div>
          <h2 className='text-2xl md:text-3xl font-bold mb-4 border-b pb-2'>Menu</h2>
       {restaurant.menu?.map((menuCategory) => (
      <div className="mb-8">

         <h2 className='text-xl md:text-2xl font-semibold mb-3'> {menuCategory.category}</h2>
         <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {menuCategory?.menuItem?.map((item)=> (
    <div className=' flex flex-col md:flex-row bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'>
        {item?.productImage?.url && (

        <div className='relative w-full md:w-48 h-50 md:h-auto flex-shrink-0'>
         
       <Image
      src={item.productImage.url}
       alt={item.name}
        fill
       className="object-cover "
                      />
                            </div>        
                            )}
           {/* content */}
        <div className='relative p-4 flex flex-col justify-between'>
        <Plus onClick={()=> handleAddToCart(item)} className=' cursor-pointer absolute top-2 right-2 text-white bg-indigo-600 rounded-full p-1 z-20' />   
     <h4 className='text-lg md:text-xl font-bold mb-2'>{item?.name}</h4>
        <p className='text-gray-600 mb-2'>{item?.description}</p>    
       <div className='mt-2 text-indigo-600 font-semibold text-lg'>  ${item.price.toFixed(2)}  </div> 
            </div>
                            
      </div>
                      ))}
                </div>
         </div>
                ))}
            </div>
                <ReviewSection restaurant={restaurant} />
    </div>
  )
}

export default RestaurantDetails