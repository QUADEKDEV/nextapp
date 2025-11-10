
import React from 'react'
import useSWR from 'swr'
import { Product } from '../utils/type'
const fetcher=(url:string)=>fetch(url).then(res=>res.json())
//?-- null safe operator
const ProductListCL = () => {

    const response = useSWR<Product[]>("https://fakestoreapi.com/products", fetcher);
    if(response.error){
        return "be like say you go try again"
    }
  return (
    <div>
      {response.data && response.data.map((each)=><div key={each.id}>{each.id}</div>)}
    </div>
  )
}

export default ProductListCL
