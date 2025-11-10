
import { Product } from "@/app/utils/type";
// import { useState,useEffect } from 'react';

const ProductLuistS = async () => {
  //   const [products, setProducts] = useState<Product[]>([]);
  //    useEffect(() => {
  //   fetch('https://fakestoreapi.com/products')
  //     .then(res => res.json())
  //     .then(data => setProducts(data))
  //     .catch(err => console.error('Error:', err));
  // }, []);
  const products: Product[] = await fetch(
    "https://fakestoreapi.com/products"
  ).then((res) => res.json());
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 h-screen overflow-scroll">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-contain mb-3"
            />
            <h2 className="font-semibold text-sm mb-2">{product.title}</h2>
            <p className="text-gray-700 font-bold">${product.price}</p>
          </div>
        ))}
      </div>
    </div>




  );
};

export default ProductLuistS;
