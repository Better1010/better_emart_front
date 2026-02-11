"use client";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  FaArrowLeft,
  FaArrowRight,
  FaShoppingCart,
  FaHeart,
  FaGift,
} from "react-icons/fa";
import Image from "next/image";
import { useCart } from "../Shared/Cart/CartProvider";
import addToWishlist from "../Wishlist/addToWishlist";
import { GridLoader } from "react-spinners";
import { useUser } from "@clerk/nextjs";

const RelatedProducts = () => {
  const { user } = useUser();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const router = useRouter();
  const { addToCart } = useCart();

  // URL params (client-side)
  const searchParams =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
  const currentProductId = searchParams.get("product");
  const currentProductName = searchParams.get("name");
  const isBasket = searchParams.has("basket");
  const excludedProductId = currentProductId || "";

  const viewportRef = useRef(null);

  useEffect(() => {
    if (!currentProductId) {
      setRelatedProducts([]);
      setLoading(false);
      return;
    }

    const fetchProductAndRelated = async () => {
      setLoading(true);
      try {
        const productRes = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${currentProductId}`
        );
        const product = productRes.data;

        if (product && product.subcategory) {
          const relatedRes = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/subcategory/${encodeURIComponent(
              product.subcategory
            )}`
          );

          const related = (relatedRes.data || []).filter(
            (p) => p._id !== currentProductId && p.showProduct === "On"
          );

          const q = (currentProductName || "").toLowerCase();
          const sorted = related.sort((a, b) => {
            const A = (a?.name || "").toLowerCase();
            const B = (b?.name || "").toLowerCase();
            if (A.includes(q) && !B.includes(q)) return -1;
            if (!A.includes(q) && B.includes(q)) return 1;
            return 0;
          });

          setRelatedProducts(sorted);
        } else {
          // no subcategory -> nothing related
          setRelatedProducts([]);
        }
      } catch (err) {
        console.error(err);
        setError(`Error: ${err?.message || "Failed to load related products"}`);
        setRelatedProducts([]); // still render empty state
      } finally {
        setLoading(false);
      }
    };

    fetchProductAndRelated();
  }, [currentProductId, currentProductName]);

  const handleProductClick = (id, productName) => {
    const params = new URLSearchParams(window.location.search);
    if (typeof productName === "string") {
      const firstWord = productName.split(" ")[0];
      params.set("product", id);
      params.set("name", encodeURIComponent(firstWord));
      if (!params.has("basket")) params.delete("basket");
      router.push(`?${params.toString()}`, { scroll: false });
    }
  };

  const handleAddToCart = (product) => addToCart(product, 1);
  const handleAddToBasket = (product) => {
    const updated = { ...product, name: `${product.name} (basket)` };
    addToCart(updated, 1);
  };
  const handleAddToWishlist = async (productId) => {
    await addToWishlist(productId, null, user?.id);
  };

  // Scroll one "page" (the viewport width)
  const scrollByPage = (dir) => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <GridLoader color="#16a34a" size={16} margin={4} />
      </div>
    );
  }
  if (error) return <div>{error}</div>;

  // Filter out the current product; if this is empty, show empty state (incl. when there was only one item total)
  const filteredProducts = relatedProducts.filter(
    (p) => p._id !== excludedProductId
  );

  return (
    <section className="relative py-6">
      <h1 className="mt-10 mb-10 text-xl font-bold">Related Products</h1>

      {/* Empty state */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-green-100 bg-white/90 p-8 text-center shadow-sm">
          <p className="text-gray-800 font-medium">No related products found</p>
          <p className="text-gray-600 text-sm mt-1">
            Try browsing other categories or check back later.
          </p>
        </div>
      ) : (
        /* 3 columns: Prev | Viewport | Next */
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollByPage(-1)}
            className="rounded-full bg-primary text-white p-3 shadow-md hover:bg-green-700 active:scale-95"
          >
            <FaArrowLeft />
          </button>

          {/* Viewport (cards stay inside this area, arrows outside) */}
          <div
            ref={viewportRef}
            className="relative overflow-x-auto px-2 py-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* Hide the horizontal scrollbar (webkit) + responsive grid math */}
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
              /* Responsive grid: 1 card on mobile, 2 on tablet, 4 on desktop */
              .rel-track {
                --gap: 1rem;
                display: grid;
                grid-auto-flow: column;
                grid-auto-columns: 100%;
                gap: var(--gap);
                scroll-snap-type: x mandatory;
              }
              @media (min-width: 640px) {
                .rel-track {
                  grid-auto-columns: calc((100% - 1 * var(--gap)) / 2);
                }
              }
              @media (min-width: 1024px) {
                .rel-track {
                  grid-auto-columns: calc((100% - 3 * var(--gap)) / 4);
                }
              }
              .snap-start {
                scroll-snap-align: start;
              }
            `}</style>

            {/* Track */}
            <div className="rel-track">
              {filteredProducts.map((product) => (
                <div key={product._id} className="snap-start">
                  {/* Card */}
                  <div
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.03] transition-transform duration-300 cursor-pointer w-full"
                    onClick={() =>
                      handleProductClick(product._id, product.name)
                    }
                  >
                    <div className="w-full h-48 p-2">
                      <div className="w-full h-full overflow-hidden rounded-xl flex items-center justify-center">
                        <Image
                          src={product.images?.[0]}
                          alt={product.name || "Product image"}
                          width={320}
                          height={192}
                          className="w-full h-full object-contain object-center transition-transform duration-300 ease-in-out hover:scale-110"
                        />
                      </div>
                    </div>

                    <div className="p-3 sm:p-4 flex flex-col">
                      {/* Responsive name height */}
                      <h3 className="text-gray-900 mb-1 line-clamp-2 leading-snug h-10 sm:h-12 text-sm sm:text-base">
                        {typeof product.name === "string"
                          ? product.name
                          : "Unnamed Product"}
                      </h3>

                      <p className="text-primary font-bold text-base sm:text-lg">
                        ৳{product.price}
                      </p>

                      <div className="flex justify-center items-center gap-2 sm:gap-3 mt-2 sm:mt-3">
                        {isBasket ? (
                          <button
                            aria-label="Add to basket"
                            className="w-12 h-10 sm:w-14 sm:h-12 rounded-lg flex items-center justify-center transition-all duration-300 bg-[#50AA1B] hover:-translate-y-0.5 hover:bg-green-700"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToBasket(product);
                            }}
                          >
                            <FaGift className="text-white text-lg sm:text-xl" />
                          </button>
                        ) : (
                          <button
                            aria-label="Add to cart"
                            className="w-12 h-10 sm:w-14 sm:h-12 rounded-lg flex items-center justify-center transition-all duration-300 bg-[#50AA1B] hover:-translate-y-0.5 hover:bg-green-700"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                          >
                            <FaShoppingCart className="text-white text-lg sm:text-xl" />
                          </button>
                        )}

                        <button
                          aria-label="Add to wishlist"
                          className="w-12 h-10 sm:w-14 sm:h-12 rounded-lg flex items-center justify-center transition-all duration-300 bg-[#FFD700] hover:-translate-y-0.5 hover:bg-yellow-500"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToWishlist(product._id);
                          }}
                        >
                          <FaHeart className="text-white text-lg sm:text-xl" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollByPage(1)}
            className="rounded-full bg-primary text-white p-3 shadow-md hover:bg-green-700 active:scale-95"
          >
            <FaArrowRight />
          </button>
        </div>
      )}
    </section>
  );
};

export default RelatedProducts;
