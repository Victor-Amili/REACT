import React from 'react';
import { useCart } from './CartContext';

const Navbar = () => {
  const { totalItems, totalPrice } = useCart();
  
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#333', color: '#fff' }}>
      <h2>Global Shop</h2>
      <div>
        <span>Items: <strong>{totalItems}</strong></span>
        <span style={{ marginLeft: '20px' }}>Total: <strong>${totalPrice}</strong></span>
      </div>
    </nav>
  );
};

export default Navbar;