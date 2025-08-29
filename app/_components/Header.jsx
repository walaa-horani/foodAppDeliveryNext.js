"use client"
import { Button } from '@/@/components/ui/button'
import { SignInButton, SignOutButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs'
import { Sign } from 'crypto'
import { Search, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import React, { useContext, useEffect, useState } from 'react'
import { UpdateCartContext } from './_context/UpdateCartConetext'
import GlobalApi from '../_utils/GlobalApi'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import CartInfo from './CartInfo'
import Link from 'next/link'

function Header() {
  const {user} = useUser()
    const { cartItems, setCartItems } = useContext(UpdateCartContext)
    const [cart,setCart] = useState([])
    useEffect(()=>{
     user && getUserCart()
      console.log("Cart Items:",cartItems)
    },[user && cartItems])


    const getUserCart=()=>{
      GlobalApi.getUserCart(user.primaryEmailAddress.emailAddress).then((resp)=>{
        setCart( resp?.shoppingCarts)
      })
    }
  return (
    <div className='flex items-center justify-between p-4 ' style={{ boxShadow: '0 2px 3px 0 #eaebfc' }}>

        <Image src="/logo.png" alt="Logo" width={100} height={100} />
    <div className='flex  border rounded-xl p-3 bg-[#eaebfc]'>
        <input className='outline-none '  type='text' placeholder='Search...' />
        <Search/>
    </div>
    
    <div className='flex gap-4'>

      {!user && (
        <>
       
 <SignInButton mode='modal'>
 <Button>Signin</Button>
        </SignInButton>
        <SignUpButton mode='modal'>
          <Button>Signup</Button>
        </SignUpButton>
         </>
      )}
      

      <Popover>
  <PopoverTrigger asChild>
    <div className='relative cursor-pointer'>
        <span className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-1 text-xs'>{cart.length}</span>
      <ShoppingCart className='text-[#4f46e5]'/>
      </div>

  </PopoverTrigger>
  <PopoverContent>
    
      <CartInfo cart={cart}/>

  </PopoverContent>
</Popover>
         
       

      <DropdownMenu>
  <DropdownMenuTrigger> <UserButton /></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
  <Link href="/user">   <DropdownMenuItem>Profile</DropdownMenuItem></Link>
  <Link href="/orders">   <DropdownMenuItem>My Orders</DropdownMenuItem></Link>
  <Link href="/">   <DropdownMenuItem><SignOutButton /></DropdownMenuItem></Link>

  </DropdownMenuContent>
</DropdownMenu>
        
      
    </div>
    </div>
  )
}

export default Header