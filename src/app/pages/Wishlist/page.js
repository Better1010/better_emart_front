"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import { FaShoppingCart, FaTrash } from "react-icons/fa";
import { useCart } from "../Shared/Cart/CartProvider";
import addToWishlist from "../Wishlist/addToWishlist";
import removeFromWishlist from "../Wishlist/removeFromWishlist";
import { GridLoader } from "react-spinners"; // ✅ added

const Wishlist = () => {
  const { user, isLoaded } = useUser();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imgLoaded, setImgLoaded] = useState({}); // ✅ track per-image load state
  const { addToCart } = useCart();

  const fetchWishlist = useCallback(async () => {
    try {
      if (user) {
        // For now, we'll use localStorage for wishlist
        // In a production app, you might want to use a backend API
        const wishlistData = localStorage.getItem(`wishlist_${user.id}`);
        if (wishlistData) {
          const wishlist = JSON.parse(wishlistData);
          
          const productPromises = wishlist.map(id =>
            fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${id}`).then(res => res.json())
          );
          const products = await Promise.all(productPromises);

          setProducts(products);
        } else {
          setProducts([]);
        }
      }
    } catch (error) {
      console.error("Error fetching wishlist or products:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (isLoaded) {
      if (user) {
        fetchWishlist();
      } else {
        setProducts([]);
        setLoading(false);
      }
    }
  }, [isLoaded, user, fetchWishlist]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const handleRemoveFromWishlist = async (product) => {
    try {
      await removeFromWishlist(product._id, user?.id);
      setProducts(products.filter((p) => p._id !== product._id));
      
      // Trigger wishlist update event for navbar
      window.dispatchEvent(new CustomEvent('wishlistUpdated', { 
        detail: { userId: user?.id, count: products.length - 1 } 
      }));
    } catch (error) {
      console.error("Error removing product from wishlist:", error);
    }
  };

  const handleAddToCartAndRemoveFromWishlist = (product) => {
    handleAddToCart(product);
    handleRemoveFromWishlist(product);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 mt-4 mb-10">
      <h1 className="text-3xl sm:text-4xl font-bold mb-10 text-center text-primary">
        My Wishlist
      </h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          {/* ✅ GridLoader replaces previous spinner */}
          <GridLoader color="#16a34a" size={12} margin={4} />
        </div>
      ) : (
        <>
          {products.length === 0 ? (
            <div className="text-center text-gray-600 text-lg">
              Your wishlist is empty.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white border rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group overflow-hidden"
                >
                  {/* Image section */}
                  <div className="relative w-full h-56 flex items-center justify-center bg-white">
                    {/* ✅ image loader overlay (shown until this image finishes loading) */}
                    {!imgLoaded[product._id] && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <GridLoader color="#16a34a" size={10} margin={4} />
                      </div>
                    )}

                    <Image
                      src={product.images?.[0] || "/fallback-image.jpg"}
                      alt={product.name}
                      width={320}
                      height={224}
                      className={`object-contain max-h-52 w-auto mx-auto transition-transform duration-300 group-hover:scale-105 ${
                        imgLoaded[product._id] ? "opacity-100" : "opacity-0"
                      }`}
                      onLoadingComplete={() =>
                        setImgLoaded((s) => ({ ...s, [product._id]: true }))
                      }
                    />
                  </div>

                  {/* Details section */}
                  <div className="p-4">
                    <h2 className="text-gray-800 text-base truncate mb-2 text-center">
                      {product.name
                        ? product.name
                            .split(" ")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1)
                            )
                            .join(" ")
                        : "Untitled Product"}
                    </h2>

                    <p className="text-primary text-center font-bold text-lg mb-4">
                      ৳{product.price}
                    </p>

                    <div className="flex justify-between">
                      <button
                        onClick={() =>
                          handleAddToCartAndRemoveFromWishlist(product)
                        }
                        className="flex items-center gap-1 bg-primary hover:bg-green-700 text-white text-sm font-bold px-3 py-1 rounded-lg shadow-sm transition-all"
                      >
                        <FaShoppingCart /> Add
                      </button>
                      <button
                        onClick={() => handleRemoveFromWishlist(product)}
                        className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-lg shadow-sm transition-all"
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Wishlist;
