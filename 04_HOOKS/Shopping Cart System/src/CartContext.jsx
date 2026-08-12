import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Add Item
  const addToCart = (product) => {
    const newItem = { ...product, cartId: Date.now() + Math.random() };
    setCartItems((prev) => [...prev, newItem]);
  };

  // Remove Item
  const removeFromCart = (cartId) => {
    setCartItems((prev) => prev.filter(item => item.cartId !== cartId));
  };

  // Clear Cart
  const clearCart = () => setCartItems([]);

  // Totals (Derived State)
  const totalItems = cartItems.length;
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, addToCart, removeFromCart, clearCart, totalItems, totalPrice 
    }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook for easier access
export const useCart = () => useContext(CartContext);