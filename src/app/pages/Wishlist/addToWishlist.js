// Wishlist service now uses localStorage for simplicity
// In a production app, you might want to use a backend API

import { toast } from 'react-toastify';

// Pass a callback to update the wishlist length
const addToWishlist = async (productId, updateWishlistLength, userId) => {
  if (userId) {
    try {
      const wishlistData = localStorage.getItem(`wishlist_${userId}`);
      const wishlist = wishlistData ? JSON.parse(wishlistData) : [];
      
      if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem(`wishlist_${userId}`, JSON.stringify(wishlist));
        
        // Trigger a custom event to notify navbar of wishlist update
        window.dispatchEvent(new CustomEvent('wishlistUpdated', { 
          detail: { userId, count: wishlist.length } 
        }));
      }

      // Update the wishlist length in the callback function
      if (updateWishlistLength) {
        updateWishlistLength();
      }
    } catch (error) {
      console.error('Error adding to wishlist:', error);
    }
  } else {
    toast.info('Please sign in to add items to wishlist', {
      position: "top-right",
      autoClose: 3000,
    });
  }
};

export default addToWishlist;
