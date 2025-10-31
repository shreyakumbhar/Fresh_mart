
import React, { createContext, useState } from 'react';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [selectedId, setSelectedId] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);

 
const addToCart = (id) => {
  setSelectedId((prev) => {
    if (prev.includes(id)) {
      alert('This product is already in the cart.');
      return prev;
    }
    return [...prev, id];
  });
};
  return (
    <ProductContext.Provider value={{ selectedId,  addToCart,cartItems,setCartItems,setSelectedId, grandTotal, setGrandTotal}}>
      {children}
    </ProductContext.Provider>
  );
};
