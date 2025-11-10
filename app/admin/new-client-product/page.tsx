"use client"
import React from 'react'
import { addProduct } from '@/app/utils/action';
import { useRef } from 'react';

const Page = () => {
  const titleRef=useRef<HTMLInputElement>(null)
   const priceRef = useRef<HTMLInputElement>(null);

   const uploadProduct=async ()=>{
    const title=titleRef.current?.value;
    const price = priceRef.current?.value;
    if(title &&price){
      await addProduct({title,price})
    }
   }
   
  return (
    <div className="flex justify-between h-screen w-full items-center bg-gray-100">
      <form
        
        className="rounded-xl p-3 w-full  max-w-xl bg-white shadow flex flex-col gap-4"
      >
        <h3 className="text-lg font-medium">New  Client Product Page</h3>
        <input type="text" ref={titleRef} name="title" className="rounded p-2 border" placeholder='title'  />
        <input ref={priceRef} type="text" name="price" className="rounded p-2 border" placeholder='price' />
        <button   type="submit" className='bg-green-600 p-5' onClick={uploadProduct}>Submit</button>
      </form>
    </div>
  );
}

export default Page
