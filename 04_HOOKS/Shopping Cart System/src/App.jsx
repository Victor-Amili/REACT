import React from 'react';
import { CartProvider } from './CartContext';
import Navbar from './Navbar';
import Product from './Product';
import Cart from './Cart';

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <div style={{ maxWidth: '800px', margin: 'auto' }}>
        <Product />
        <Cart />
      </div>
    </CartProvider>
  );
}