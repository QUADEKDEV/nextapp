import React, { Suspense } from 'react'
import ProductLuistS from '@/app/components/ProductLuistS'
const page = () => {
  return (
    <div>
      <Suspense fallback={<div>Product is loading here</div>}>
        <ProductLuistS/>
      </Suspense>
      
    </div>
  );
}

export default page
