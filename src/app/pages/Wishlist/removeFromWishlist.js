// Wishlist service now uses localStorage for simplicity
// In a production app, you might want to use a backend API

const removeFromWishlist = async (productId, userId) => { // Change parameter to productId
  if (!userId) {
    alert('Please log in to remove from wishlist');
    return;
  }

  try {
    const wishlistData = localStorage.getItem(`wishlist_${userId}`);
    if (wishlistData) {
      const wishlist = JSON.parse(wishlistData);
      
      // Check if productId is in the wishlist
      if (!wishlist.includes(productId)) {
        console.log('ID not found in wishlist:', productId);
        return;
      }

      // Remove productId from wishlist
      const updatedWishlist = wishlist.filter(id => id !== productId);
      localStorage.setItem(`wishlist_${userId}`, JSON.stringify(updatedWishlist));
      
      // Trigger a custom event to notify navbar of wishlist update
      window.dispatchEvent(new CustomEvent('wishlistUpdated', { 
        detail: { userId, count: updatedWishlist.length } 
      }));
    } else {
      console.log('No wishlist found for user:', userId);
    }
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    alert('Error removing product from wishlist');
  }
};

export default removeFromWishlist;
