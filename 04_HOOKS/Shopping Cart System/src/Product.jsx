import React from 'react';
import { useCart } from './CartContext';
import laptopImg from './assets/laptop.jpg'; 
import phoneImg from './assets/phone.jpg';
import headphonesImg from './assets/headphones.jpg';
import keyboardImg from './assets/keyboard.webp';

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Headphones", price: 200 },
  { id: 4, name: "Keyboard", price: 150 }
];

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px' }}>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

const Product = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '15px' }}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default Product;