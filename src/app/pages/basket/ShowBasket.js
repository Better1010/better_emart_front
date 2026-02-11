"use client";
import React from "react";
import Image from "next/image";
import { useCart } from "../Shared/Cart/CartProvider";
import giftBg from "../../../images/gift_basket2.png";
import giftBackground from "../../../images/gift_busket_background.jpg";
import { useRouter } from "next/navigation";

const ShowBasket = () => {
  const router = useRouter();
  const { addToCart, cartItems, updateItemQuantity } = useCart();

  const handleClick = (basket) => {
    router.push(`/pages/freshdeals?basket`);
  };

  return (
    <div className="relative w-full h-[550px] overflow-hidden flex items-center justify-center bg-white">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="relative w-[100%] h-[100%]">
          <Image
            src={giftBackground}
            alt="Basket Background"
            layout="fill"
            objectFit="cover"
            className="rounded-xl shadow-md"
            priority
          />
        </div>
      </div>

      <div className="relative z-20 text-white h-full flex items-center justify-center px-4 sm:px-8 py-6 sm:py-12">
        <div className="w-full max-w-[90%] sm:max-w-[600px] mx-auto text-center">
          <h1 className="bg-gray-50 text-gray-800 text-2xl sm:text-4xl px-4 py-3 rounded-lg shadow-lg font-bold mb-6 border-4 border-black">
            Find Your Dream Gift Basket
          </h1>
          <Image
            src={giftBg}
            alt="Gift Basket"
            width={320}
            height={220}
            priority 
            fetchPriority="high"
            className="hover:scale-110 transition duration-300 ease-in-out object-contain object-center mx-auto"
          />
          <button
            onClick={handleClick}
            className="bg-stone-50 hover:bg-primary text-black hover:text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300 mt-3"
          >
            Pick the Perfect Gift
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShowBasket;
