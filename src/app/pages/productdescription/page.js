"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import {
  FaPlus,
  FaMinus,
  FaShoppingCart,
  FaGift,
  FaCheck,
  FaTag,
  FaStore,
  FaWeightHanging,
  FaInfoCircle,
  FaBoxes,
} from "react-icons/fa";
import Image from "next/image";
import { useCart } from "../Shared/Cart/CartProvider";
import RelatedProducts from "./RelatedProducts";
import { PulseLoader } from "react-spinners";
import { useUser } from "@clerk/nextjs";

const ProductDescriptionContent = ({ id }) => {
  const [product, setProduct] = useState(null);
  const [wholesaleQuantity, setQuantity] = useState(1);
  const [isWholesale, setIsWholesale] = useState(false);
  const [calculation, setCalculation] = useState(0);
  const { addToCart } = useCart();
  const { user } = useUser();

  const searchParams = useSearchParams();
  const isBasket = searchParams.has("basket");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${id}`
        );
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  useEffect(() => {
    if (isWholesale && product) {
      const wholesaleQuantity = parseInt(product.wholesaleQuantity, 10);
      setQuantity(wholesaleQuantity);
    } else {
      setQuantity(1);
    }
  }, [isWholesale, product]);

  const handleQuantityChange = (type) => {
    const wholesaleQuantity = parseInt(product.wholesaleQuantity, 10);
    setQuantity((prev) => {
      if (type === "increase") return prev + 1;
      if (type === "decrease") {
        if (isWholesale && prev > wholesaleQuantity) return prev - 1;
        if (!isWholesale && prev > 1) return prev - 1;
      }
      return prev;
    });
  };

  useEffect(() => {
    if (isWholesale && product) {
      setCalculation(
        (product.price - product.wholesalePrice) * wholesaleQuantity
      );
    }
  }, [wholesaleQuantity, isWholesale, product]);

  const handleAddToCart = () => {
    if (product && addToCart) {
      const productToAdd = {
        ...product,
        type: isWholesale ? "wholesale" : "retail",
        price: isWholesale ? product.wholesalePrice : product.price,
      };
      addToCart(productToAdd, wholesaleQuantity);
    }
  };

  const handleAddToBasket = () => {
    if (product && addToCart) {
      const updatedProduct = {
        ...product,
        type: isWholesale ? "wholesale" : "retail",
        price: isWholesale ? product.wholesalePrice : product.price,
        name: `${product.name} (basket)`,
      };
      addToCart(updatedProduct, wholesaleQuantity);
    }
  };

  const [cartClicked, setCartClicked] = useState(false);
  const [basketClicked, setBasketClicked] = useState(false);

  const handleCartClick = () => {
    // Only change button state to "Added" if user is logged in
    if (user) {
      setCartClicked(true);
      handleAddToCart();
      setTimeout(() => setCartClicked(false), 1500);
    } else {
      // If not logged in, just call addToCart (which will show toastify message)
      handleAddToCart();
    }
  };

  const handleBasketClick = () => {
    // Only change button state to "Added" if user is logged in
    if (user) {
      setBasketClicked(true);
      handleAddToBasket();
      setTimeout(() => setBasketClicked(false), 1500);
    } else {
      // If not logged in, just call addToBasket (which will show toastify message)
      handleAddToBasket();
    }
  };

  if (!product) {
    return (
      <div className="container mx-auto p-4 flex justify-center items-center">
        <PulseLoader color="#16a34a" size={12} />
      </div>
    );
  }

  const displayImage =
    isWholesale && product.images[1] ? product.images[1] : product.images[0];

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white border border-gray-300 rounded-2xl shadow-inner p-6 sm:p-8 font-sans">
        <div className="flex flex-col lg:flex-row">
          {/* Product Image */}
          <div className="flex-shrink-0 lg:w-1/3 mb-6 lg:mb-0 flex justify-center items-center">
            {product.images && product.images.length > 0 && (
              <Image
                src={displayImage}
                alt={product.name}
                className={`object-cover rounded-xl transition-all duration-500 ease-in-out transform ${
                  isWholesale ? "scale-105" : "scale-100"
                }`}
                width={370}
                height={370}
                loading="lazy"
              />
            )}
          </div>

          {/* Product Details */}
          <div className="lg:ml-8 lg:w-2/3">
            <p className="font-bold text-gray-900 mb-4 text-2xl sm:text-3xl tracking-wide">
              {product.name}
            </p>

            {/* Price Buttons */}
            <div className="flex flex-col items-center mb-6 space-y-3">
              <div className="flex items-center justify-center space-x-3">
                <button
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm sm:text-base font-semibold transition-all duration-300 ${
                    !isWholesale
                      ? "bg-yellow-500 text-white"
                      : "bg-gray-200 text-gray-900"
                  }`}
                  onClick={() => setIsWholesale(false)}
                >
                  <FaTag />
                  <span>Retail: ৳{product.price}</span>
                </button>
                <button
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm sm:text-base font-semibold transition-all duration-300 ${
                    isWholesale
                      ? "bg-yellow-500 text-white"
                      : "bg-gray-200 text-gray-900"
                  }`}
                  onClick={() => setIsWholesale(true)}
                >
                  <FaBoxes />
                  <span>Wholesale: ৳{product.wholesalePrice}</span>
                </button>
              </div>

              {isWholesale && (
                <div className="text-center bg-green-100 border border-green-500 rounded-lg shadow-md px-4 py-3 w-44">
                  <span className="text-green-800 font-bold block">
                    You Saved!
                  </span>
                  <span className="text-2xl font-extrabold text-yellow-500 animate-bounce">
                    ৳{calculation}
                  </span>
                </div>
              )}

              {/* Quantity Control */}
              <div className="flex items-center justify-center space-x-4">
                <button
                  className="btn btn-circle btn-sm bg-gray-300 hover:bg-gray-400 text-gray-700"
                  onClick={() => handleQuantityChange("decrease")}
                >
                  <FaMinus />
                </button>
                <span className="text-lg font-semibold">
                  {wholesaleQuantity}
                </span>
                <button
                  className="btn btn-circle btn-sm bg-gray-300 hover:bg-gray-400 text-gray-700"
                  onClick={() => handleQuantityChange("increase")}
                >
                  <FaPlus />
                </button>
              </div>

              {/* Add to Cart */}
              <div className="flex justify-center">
                {isBasket ? (
                  <button
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg shadow-md transition-all duration-300 text-base sm:text-lg font-bold ${
                      basketClicked
                        ? "bg-blue-600 text-white scale-105"
                        : "bg-primary text-white hover:bg-green-700"
                    }`}
                    onClick={handleBasketClick}
                    disabled={basketClicked}
                  >
                    {basketClicked ? (
                      <>
                        <FaCheck /> <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <span>Add To Basket</span> <FaGift />
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    className={`flex items-center space-x-2 px-7 py-3 rounded-lg shadow-md transition-all duration-300 text-lg sm:text-xl font-bold ${
                      cartClicked
                        ? "bg-green-600 text-white scale-105"
                        : "bg-primary text-white hover:bg-primary-dark"
                    }`}
                    onClick={handleCartClick}
                    disabled={cartClicked}
                  >
                    {cartClicked ? (
                      <>
                        <FaCheck /> <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <span>Add To Cart</span> <FaShoppingCart />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-4 text-lg">
              {/* Store Price */}
              <div className="flex items-start">
                <FaStore className="mr-2 text-primary text-xl mt-1 flex-shrink-0" />
                <div className="text-left text-gray-700">
                  <span className="font-bold">Store Price: </span>৳
                  {product.storePrice}
                </div>
              </div>

              {/* Quantity Type */}
              <div className="flex items-start">
                <FaWeightHanging className="mr-2 text-primary text-xl mt-1 flex-shrink-0" />
                <div className="text-left text-gray-700">
                  <span className="font-bold">Type of Quantity: </span>
                  {product.quantityType.toLowerCase()}
                </div>
              </div>

              {/* Description */}
              <div className="flex items-start">
                <FaInfoCircle className="mr-2 text-primary text-xl mt-1 flex-shrink-0" />
                <div className="text-left leading-relaxed text-gray-700">
                  <span className="font-bold">Description: </span>
                  {product.description}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RelatedProducts />
    </div>
  );
};

const ProductDescription = ({ id }) => (
  <Suspense fallback={<div>Loading...</div>}>
    <ProductDescriptionContent id={id} />
  </Suspense>
);

export default ProductDescription;
