"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { toast } from 'react-toastify';
import { saveCart, getCart } from './cartService';

const CartContext = createContext();
const CartStateContext = createContext();
const CartDetailsContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const useCartState = () => useContext(CartStateContext);
export const useCartDetails = () => useContext(CartDetailsContext);

export const CartProvider = ({ children }) => {
  const { user, isLoaded } = useUser();
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartDetails, setCartDetails] = useState({ items: [], total: 0 });
  const [tempCartItems, setTempCartItems] = useState([]); // Temporary storage for cart items before login

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const items = await getCart();
        setCartItems(Array.isArray(items) ? items : []);
      } catch (error) {
        console.error('Error fetching cart:', error);
        setCartItems([]);
      }
    };

    if (isLoaded) {
      if (user) {
        fetchCart();
        // If user logs in, add temporary cart items to the user's cart
        if (tempCartItems.length > 0) {
          setCartItems(prevItems => {
            const newCartItems = [...prevItems, ...tempCartItems];
            // Save cart after state update
            setTimeout(() => saveCart(newCartItems), 0);
            return newCartItems;
          });
          setTempCartItems([]); // Clear temporary items
        }
      } else {
        setCartItems([]);
      }
    }
  }, [isLoaded, user, tempCartItems]);

  const addToCart = async (product, quantity) => {
    const existingItemIndex = cartItems.findIndex(item => item.name === product.name);

    if (!user) {
      // If not logged in, store the item temporarily
      const newItem = { 
        ...product, 
        cartId: product._id, 
        quantity,
        costPerUnit: product.costPerUnit // Explicitly ensure costPerUnit is included
      };
      setTempCartItems(prev => [...prev, newItem]);
      toast.info('Please sign in to add items to cart', {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    let updatedCartItems;

    if (existingItemIndex !== -1) {
      updatedCartItems = [...cartItems];
      updatedCartItems[existingItemIndex] = {
        ...updatedCartItems[existingItemIndex],
        quantity: updatedCartItems[existingItemIndex].quantity + quantity
      };
    } else {
      const newItem = {
        ...product,
        cartId: product._id,
        quantity: quantity,
        costPerUnit: product.costPerUnit // Explicitly ensure costPerUnit is included
      };
      updatedCartItems = [...cartItems, newItem];
    }

    setCartItems(updatedCartItems);
    await saveCart(updatedCartItems);
  };

  const removeFromCart = async (cartId) => {
    const newCartItems = cartItems.filter(item => item.cartId !== cartId);
    setCartItems(newCartItems);
    await saveCart(newCartItems);
  };

  const updateItemQuantity = async (cartId, type) => {
    const newCartItems = cartItems.map(item => {
      if (item.cartId === cartId) {
        const newQuantity = type === 'increase' ? item.quantity + 1 : item.quantity - 1;
        if (newQuantity < 1) {
          return null; // Mark item for removal
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item !== null); // Remove items marked for removal

    setCartItems(newCartItems);
    await saveCart(newCartItems);
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const saveCartDetails = (details) => {
    setCartDetails(details);
  };

  const totalPrice = Array.isArray(cartItems) 
    ? cartItems.reduce((total, item) => total + (item.price * item.quantity), 0) 
    : 0;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateItemQuantity,
        totalPrice,
        clearCartItems: async () => {
          setCartItems([]);
          await saveCart([]);
        },
      }}
    >
      <CartStateContext.Provider
        value={{
          isCartOpen,
          toggleCart,
          itemCount: cartItems.length,
        }}
      >
        <CartDetailsContext.Provider
          value={{
            cartDetails,
            saveCartDetails,
          }}
        >
          {children}
        </CartDetailsContext.Provider>
      </CartStateContext.Provider>
    </CartContext.Provider>
  );
};
