import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaShoppingCart, FaHeart } from "react-icons/fa";
import Image from "next/image";
import { useCart } from "../Shared/Cart/CartProvider";
import Cart from "../Shared/Cart/Cart";
import ProductDescription from "../productdescription/page";
import addToWishlist from "../Wishlist/addToWishlist";
import Spinner from "./../../../components/Spinner";
import { useUser } from "@clerk/nextjs";

const SPINNER_TIMEOUT_MS = 100; // safety timeout

const FeaturedProducts = () => {
  const { user } = useUser();
  const [products, setProducts] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const [mounted, setMounted] = useState(false); // ✅ show loader immediately on mount

  const router = useRouter();
  const { addToCart } = useCart();
  const searchParams = useSearchParams();
  const selectedProductId = searchParams.get("product");

  useEffect(() => {
    setMounted(true); // first client render
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setFetching(true);
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/featured-products`
        );
        setProducts(data || []);
      } catch (err) {
        console.error("Error fetching featured products:", err);
        setError(`Error fetching featured products: ${err.message}`);
      } finally {
        setFetching(false);
      }
    };
    fetchProducts();
  }, []);

  // count only images we actually render
  const totalImages = useMemo(
    () =>
      (products || []).filter((p) => {
        const first = p?.images?.[0];
        return Boolean(first && (first.img || typeof first === "string"));
      }).length,
    [products]
  );

  //reset counters + start safety timeout whenever list/fetching changes
  useEffect(() => {
    setLoadedCount(0);
    setTimedOut(false);

    if (!fetching && totalImages > 0) {
      const t = setTimeout(() => setTimedOut(true), SPINNER_TIMEOUT_MS);
      return () => clearTimeout(t);
    }
  }, [fetching, totalImages]);

  // spinner logic
  const allImagesLoaded = !fetching && (totalImages === 0 || loadedCount >= totalImages);

  // ✅ show immediately on first mount OR while fetching OR while images decode
  const showSpinner = !mounted || fetching || (!fetching && !allImagesLoaded && !timedOut);

  const handleAddToWishlist = async (productId) => {
    await addToWishlist(productId, null, user?.id);
  };

  const handleProductClick = (id, productName) => {
    if (typeof productName === "string") {
      const firstWord = productName.split(" ")[0];
      router.push(
        `/pages/freshdeals?product=${id}&name=${encodeURIComponent(firstWord)}`,
        undefined,
        { shallow: true }
      );
    } else {
      console.error("Product name is undefined or not a string:", productName);
    }
  };

  const handleBackClick = () => {
    router.push("/", undefined, { shallow: true });
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const scrollLeft = () => {
    const el = document.getElementById("scrollable-container");
    if (el) el.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    const el = document.getElementById("scrollable-container");
    if (el) el.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="mx-auto p-4 pt-5 mt-5 text-center rounded-xl bg-lime-200">
      <div className="text-left mb-5">
        <h1 className="text-3xl font-bold">Featured Products</h1>
      </div>

      <Cart />

      {selectedProductId ? (
        <>
          <button onClick={handleBackClick} className="btn btn-primary mb-4">
            <FaArrowLeft />
          </button>
          <ProductDescription id={selectedProductId} />
        </>
      ) : (
        <>
          {error && <div className="text-red-500">{error}</div>}

          {/* Section container (relative for spinner overlay) */}
          <div className="relative min-h-[22rem]">
            {/* Spinner overlay during fetch AND image load/decode */}
            {showSpinner && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
                <Spinner className="w-16 h-16" />
              </div>
            )}

            {/* Left Arrow */}
            <button
              onClick={scrollLeft}
              className="absolute bg-primary text-white left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow-lg"
              aria-label="Scroll featured products left"
            >
              <FaArrowLeft />
            </button>

            {/* Scrollable Container */}
            <div
              id="scrollable-container"
              className="flex overflow-x-auto space-x-6 mt-10 p-5"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {products.map((product) => {
                const first = product?.images?.[0];
                const hasBase64 = first?.img;
                const hasUrl = typeof first === "string";

                return (
                  <div
                    key={product._id}
                    className="card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl cursor-pointer mb-6 sm:mb-0 relative transform transition-all duration-300 hover:scale-105 w-64 flex-shrink-0"
                    onClick={() => handleProductClick(product._id, product.name)}
                  >
                    {/* Image area */}
                    <div className="w-full h-48 overflow-hidden p-2 flex justify-center">
                      {hasBase64 ? (
                        <Image
                          src={`data:${first.contentType};base64,${first.img}`}
                          alt={product.name}
                          className="w-full h-48 object-contain transition-opacity duration-300"
                          width={100}
                          height={100}
                          loading="lazy"
                          placeholder="blur"
                          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAwAB/ji7+WgAAAABJRU5ErkJggg=="
                          onLoadingComplete={() => setLoadedCount((c) => c + 1)}
                          onError={() => setLoadedCount((c) => c + 1)}
                        />
                      ) : hasUrl ? (
                        <Image
                          src={first}
                          alt={product.name}
                          className="rounded-t-md w-full h-full hover:scale-150 transition duration-300 ease-in-out object-contain object-center"
                          width={100}
                          height={100}
                          loading="lazy"
                          placeholder="blur"
                          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAwAB/ji7+WgAAAABJRU5ErkJggg=="
                          onLoadingComplete={() => setLoadedCount((c) => c + 1)}
                          onError={() => setLoadedCount((c) => c + 1)}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          No Image
                        </div>
                      )}
                    </div>

                    <div className="absolute top-0 left-0 bg-yellow-400 text-black text-xs font-bold p-1 rounded-br-lg">
                      Save ৳{product.storePrice - product.price}
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <p className="text-gray-900 mb-2 text-base truncate">
                        {product.name
                          .toLowerCase()
                          .split(" ")
                          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                          .join(" ")}
                      </p>

                      <div className="flex justify-center items-center">
                        <h1 className="text-primary font-bold" style={{ fontSize: "18px" }}>
                          ৳{product.price}
                        </h1>
                        <span className="text-gray-500 line-through ml-4 mr-0.5 text-sm">
                          ৳{product.storePrice}
                        </span>
                      </div>

                      <div className="flex justify-center mt-2 sm:mt-0 space-x-2">
                        <button
                          className="w-14 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform bg-[#50AA1B] hover:-translate-y-1 hover:bg-green-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                          aria-label={`Add ${product.name} to cart`}
                        >
                          <FaShoppingCart className="text-white text-xl" />
                        </button>
                        <button
                          className="w-14 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform bg-[#FFD700] hover:-translate-y-1 hover:bg-yellow-500"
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
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              onClick={scrollRight}
              className="absolute bg-primary text-white right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow-lg"
              aria-label="Scroll featured products right"
            >
              <FaArrowRight />
            </button>
          </div>

          <style jsx>{`
            #scrollable-container::-webkit-scrollbar {
              display: none;
            }
          `}</style>
        </>
      )}
    </div>
  );
};

export default FeaturedProducts;
