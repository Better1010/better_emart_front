import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaArrowLeft, FaArrowRight, FaShoppingCart, FaHeart } from 'react-icons/fa';
import Image from 'next/image';
import { useCart } from '../Shared/Cart/CartProvider';
import { useRouter } from 'next/navigation';
import Cart from '../Shared/Cart/Cart';
import addToWishlist from "../Wishlist/addToWishlist";
import { useUser } from "@clerk/nextjs";

const CountdownTimer = ({ expirationDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(expirationDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
      {Object.keys(timeLeft).map((interval, index) => (
        <div key={index} className="p-1 sm:p-2 bg-info rounded text-white">
          <span className="countdown text-md sm:text-md font-mono">{timeLeft[interval]}</span>
          <div className="text-xs">{interval}</div>
        </div>
      ))}
    </div>
  );
};

const FeaturedProducts = () => {
  const { user } = useUser();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`);
        const featuredProducts = response.data.filter((product) => product.Pick === 'On');
        setProducts(featuredProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError(`Error fetching products: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToWishlist = async (productId) => {
    await addToWishlist(productId, null, user?.id);
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const scrollLeft = () => {
    document.getElementById('scrollable-container').scrollBy({
      left: -300,
      behavior: 'smooth',
    });
  };

  const scrollRight = () => {
    document.getElementById('scrollable-container').scrollBy({
      left: 300,
      behavior: 'smooth',
    });
  };

  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + 7); // 7 days expiration for demo

  return (
    <div className="mx-auto p-4 pt-5 mt-5 text-center rounded bg-white">
      <div className="text-left mb-5">
        <h1 className="text-3xl font-bold">Featured Products</h1>
        <div style={{ width: '100px', borderBottom: '#50AA1B 8px solid' }}></div>
        <div style={{ width: '50px', borderBottom: '#FF534D 8px solid' }}></div>
        <CountdownTimer expirationDate={expirationDate} />
      </div>

      {error && <div className="text-red-500">{error}</div>}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-10">
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="card skeleton bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl cursor-pointer mb-6 sm:mb-0 relative">
              <div className="h-48 bg-gray-300 animate-pulse"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="relative">
            {/* Left Arrow */}
            <button
              onClick={scrollLeft}
              className="absolute bg-primary text-white left-0 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full shadow-lg"
              aria-label="Scroll weekly deals left"
            >
              <FaArrowLeft />
            </button>

            {/* Scrollable Container */}
            <div id="scrollable-container" className="flex overflow-x-auto space-x-6 mt-10 scrollbar-hide p-5">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl cursor-pointer mb-6 sm:mb-0 relative transform transition-all duration-300 hover:scale-105 w-64 flex-shrink-0"
                  onClick={() => router.push(`/product/${product._id}`)} // Open the product page on click
                >
                  {/* Image */}
                  <div className="w-full h-32 overflow-hidden p-2 flex justify-center">
                    {product.images && product.images.length > 0 ? (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-32 object-contain"
                        width={100}
                        height={100}
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200"></div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="absolute top-0 left-0 bg-yellow-400 text-black text-xs font-bold p-1 rounded-br-lg">
                    Save ৳{product.storePrice - product.price}
                  </div>

                  <div className="p-4">
                    <p className="font-bold text-gray-900 mb-2 text-base">
                      {product.name
                        .toLowerCase()
                        .split(' ')
                        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(' ')}
                    </p>
                    <span className="text-gray-500 text-sm font-extrabold block text-center">
                      EACH
                    </span>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-2">
                      <div className="flex items-center mb-2 sm:mb-0">
                        <h1 className="text-primary font-bold" style={{ fontSize: '18px' }}>
                          ৳{product.price}
                        </h1>
                        <span className="text-gray-500 line-through ml-4 mr-0.5 text-sm">
                          ৳{product.storePrice}
                        </span>
                      </div>
                      <div className="flex justify-center sm:justify-end mt-2 sm:mt-0 space-x-2">
                        <button
                          className="btn rounded-full py-1 px-4"
                          style={{ backgroundColor: '#50AA1B' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                          aria-label={`Add ${product.name} to cart`}
                        >
                          <FaShoppingCart className="text-white text-xl" />
                        </button>
                        <button
                          className="btn rounded-full py-1 px-4 "
                          style={{ backgroundColor: '#FFD700' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToWishlist(product._id);
                          }}
                          aria-label={`Add ${product.name} to wishlist`}
                        >
                          <FaHeart className="text-white text-xl" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={scrollRight}
              className="absolute bg-primary  text-white right-0 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full shadow-lg"
              aria-label="Scroll weekly deals right"
            >
              <FaArrowRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default FeaturedProducts;
