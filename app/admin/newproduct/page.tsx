import React from 'react'
import { addProduct } from '@/app/utils/action';
const Page = () => {
   
  return (
    <div className="flex justify-between h-screen w-full items-center bg-gray-100">
      <form
        action={addProduct}
        className="rounded-xl p-3 w-full  max-w-xl bg-white shadow flex flex-col gap-4"
      >
        <h3 className="text-lg font-medium">New Product Page</h3>
        <input type="text" name="title" className="rounded p-2 border" placeholder='title' />
        <input type="text" name="price" className="rounded p-2 border" placeholder='price' />
        <button type="submit" className='bg-green-600 p-5'>Submit</button>
      </form>
    </div>
  );
}

export default Page
