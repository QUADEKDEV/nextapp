"use client"
import Button from '../components/Button'
import React from 'react'
import ProductListCL from '../components/ProductListCL'
import ProductList from '../components/ProductList'

const page = () => {
  return (
    <div>This is the Admin Index <Button text={'add'}/>
      <ProductListCL/>

    </div>
  )
}

export default page
