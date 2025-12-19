import React from 'react';
import ProductCard from '../components/ProductCard/ProductCard';

const products = [
  { id: 1, name: 'Headphones', price: 999 },
  { id: 2, name: 'Mobile', price: 19999 },
];

const ProductList = () => (
  <>
    <h2>Products</h2>
    {products.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
  </>
);

export default ProductList;
