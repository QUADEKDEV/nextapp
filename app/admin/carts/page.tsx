"use client"
import React, { useEffect, useState } from 'react'




interface Productapi{
    id:number,
    title:string,
    price:number,
    image:string,
}


    




interface products{
    productId:number,
    quantity:number,
}

interface Cart{
    userId:number,
    date:string,
    products:products[]
}



const page = () => {



    
    const [carts, setcarts] = useState<Cart[]>([]);
    useEffect(() => {
      fetch("https://fakestoreapi.com/carts")
        .then((res) => res.json())
        .then((data) => setcarts(data))
        .catch((err) => console.error("Error:", err));
    }, []);

  return (
    <div className="w-screen flex justify-center flex-col overflow-scroll h-screen items-center">
      <h1 className="text-9xl">CARTS</h1>
      {carts.map((item, index) => (
        <div key={index} className="border w-4/5 rounded-3xl p-6 my-5">
          <div>USER({item.userId})</div>
          <div>
            {item.products.map((product, index) => (
              <div key={index}>
                <div>
                  Product id=
                  {product.productId}
                  Quantity={product.quantity}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default page
