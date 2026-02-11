// Cart service now uses localStorage for simplicity
// In a production app, you might want to use a backend API

export const saveCart = async (cartItems) => {
  try {
    localStorage.setItem('cart', JSON.stringify({
      items: cartItems,
      timestamp: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Error saving cart:', error);
  }
};

export const getCart = async () => {
  try {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      const parsed = JSON.parse(cartData);
      const cartAgeInDays = (new Date() - new Date(parsed.timestamp)) / (1000 * 60 * 60 * 24);
      if (cartAgeInDays <= 7) {
        return parsed.items || [];
      } else {
        await clearCart(); // Clear the cart when it's older than a week
        return [];
      }
    }
  } catch (error) {
    console.error('Error getting cart:', error);
  }
  return [];
};


export const clearCart = async () => {
  try {
    localStorage.setItem('cart', JSON.stringify({
      items: [],
      timestamp: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Error clearing cart:', error);
  }
};
