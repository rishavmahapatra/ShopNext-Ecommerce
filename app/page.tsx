import React from 'react';
import ProductsList from './ProductsList';

async function page() {
    const response = await fetch('https://dummyjson.com/products/?limit=0');
    const data = await response.json();
    const {products} = data;
  return (
    <ProductsList products= {products} />
  )
}

export default page
