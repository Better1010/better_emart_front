"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useCart, useCartState } from "./CartProvider";
import { FaTimes, FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import Image from "next/image";
import basket from "../../../../images/basket.jpg";
import { useUser } from "@clerk/nextjs";
import { clearCart, saveCart } from "./cartService";

const Cart = () => {
  const { user } = useUser();
  const { cartItems, removeFromCart, totalPrice, updateItemQuantity } =
    useCart();
  const { isCartOpen, toggleCart } = useCartState();
  const router = useRouter();

  const handleCheckout = () => {
    const currentPath = window.location.pathname;
    if (user) {
      const cartDetails = { items: cartItems, total: totalPrice.toFixed(0) };
      localStorage.setItem("cartDetails", JSON.stringify(cartDetails));
      saveCart(cartItems);
      router.push("/checkout");
      toggleCart();
    } else {
      localStorage.setItem("redirectPath", currentPath);
      clearCart();
      router.push("/pages/Authentication");
    }
  };

  const handleQuantityChange = (cartId, type) => {
    updateItemQuantity(cartId, type);
  };

  return (
    <div
      className={`cart-container fixed top-0 right-0 w-[70%] sm:w-[80%] md:w-[400px] h-full bg-white shadow-lg z-[9999] transform transition-transform duration-300 ${
        isCartOpen ? "translate-x-0" : "translate-x-full"
      } flex flex-col`}
    >
      {/* Header */}
      <div className="cart-header flex justify-between items-center p-4 border-b bg-primary text-white sticky top-0 z-10">
        <span className="font-semibold">{cartItems.length} ITEMS</span>
        <button
          className="text-white text-lg"
          onClick={toggleCart}
          aria-label="Close cart"
        >
          <FaTimes />
        </button>
      </div>

      {/* Scrollable Items */}
      <div
        className="cart-items flex-1 px-4 py-2 space-y-4 overflow-y-auto"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style jsx>{`
          .cart-items::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {cartItems.length === 0 ? (
          <div className="flex justify-center items-center h-full">
            <Image
              src={basket}
              alt="basket"
              width={200}
              height={100}
              className="opacity-60"
              sizes="(max-width: 640px) 160px, 200px"
              quality={75}
              loading="lazy"
            />
          </div>
        ) : (
          cartItems.map((item) => {
            const lineTotal = (item.price * item.quantity).toFixed(0);
            return (
              <div key={item.cartId} className="border-b pb-3">
                {/* 2 columns: image | right panel (name on top, price+controls below) */}
                <div className="grid grid-cols-[56px,1fr] items-start gap-3">
                  {/* image */}
                  <Image
                    src={item.images?.[0] || basket}
                    alt={item.name}
                    width={56}
                    height={56}
                    className="rounded object-cover w-14 h-14 bg-gray-100"
                  />

                  {/* right panel */}
                  <div className="min-w-0">
                    {/* name (full width, top row) */}
                    <p
                      className="text-sm text-gray-900 leading-snug text-left"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 3, // allow a bit more before truncation
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                      title={item.name}
                    >
                      {item.name}
                    </p>

                    {/* bottom row: price (top on mobile) | controls (right on desktop) */}
                    <div className="mt-1 flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
                      {/* Price */}
                      <span className="text-primary text-base font-bold self-start">
                        ৳{lineTotal}
                      </span>

                      {/* Controls */}
                      <div className="flex items-center gap-2 ml-10 md:ml-0">
                        <button
                          onClick={() =>
                            handleQuantityChange(item.cartId, "decrease")
                          }
                          className="text-xs bg-gray-200 rounded-full w-7 h-7 flex items-center justify-center"
                          aria-label="Decrease quantity"
                        >
                          <FaMinus size={10} />
                        </button>

                        <span className="font-semibold w-5 text-center">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            handleQuantityChange(item.cartId, "increase")
                          }
                          className="text-xs bg-gray-200 rounded-full w-7 h-7 flex items-center justify-center"
                          aria-label="Increase quantity"
                        >
                          <FaPlus size={10} />
                        </button>

                        <button
                          onClick={() => removeFromCart(item.cartId)}
                          className="bg-red-500 hover:bg-red-600 text-white text-sm font-bold px-2 py-2 rounded-full shadow-sm transition-all ml-3 md:ml-4"
                          aria-label="Remove item"
                        >
                          <FaTrash size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="cart-footer p-4 border-t bg-white">
        <div className="flex justify-between font-semibold text-lg mb-4">
          <span>Total:</span>
          <span>৳{totalPrice.toFixed(0)}</span>
        </div>
        <button
          className="w-full bg-primary text-white font-bold py-2 rounded disabled:opacity-50"
          onClick={handleCheckout}
          disabled={cartItems.length === 0}
        >
          Checkout ৳ {totalPrice.toFixed(0)}
        </button>
      </div>
    </div>
  );
};

export default Cart;
