import React from 'react';
import { useCart } from './CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, totalPrice } = useCart();

  return (
    <div style={{ padding: '20px', background: '#f4f4f4', marginTop: '20px' }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? <p>Cart is empty</p> : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cartItems.map(item => (
              <li key={item.cartId} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
                {item.name} (${item.price})
                <button onClick={() => removeFromCart(item.cartId)} style={{ color: 'red' }}>Remove</button>
              </li>
            ))}
          </ul>
          <h3>Total Price: ${totalPrice}</h3>
          <button onClick={clearCart} style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '10px' }}>
            Clear Entire Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;