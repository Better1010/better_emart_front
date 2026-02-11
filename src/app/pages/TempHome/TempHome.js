"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import Image from "next/image";
import { useCart } from "../Shared/Cart/CartProvider";
import Cart from "../Shared/Cart/Cart";
import ProductDescription from "../productdescription/page";
import addToWishlist from "../Wishlist/addToWishlist";
import { useUser } from "@clerk/nextjs";
import { GridLoader } from "react-spinners";

const TempHome = () => {
  const { user } = useUser();
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const itemsPerPage = 30; // 6 rows × 5 columns = 30 products per page
  const router = useRouter();
  const { addToCart } = useCart();
  const searchParams = useSearchParams();
  const selectedProductId = searchParams.get("product");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/products`
        );

        const filteredProducts = response.data.filter(
          (product) => product.showProduct === "On"
        );

        setProducts(filteredProducts);
        setTotalPages(Math.ceil(filteredProducts.length / itemsPerPage));
      } catch (error) {
        setError(`Error fetching products: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, []);

  const handleProductClick = (id, productName) => {
    if (typeof productName === "string") {
      const firstWord = productName.split(" ")[0];
      router.push(
        `/?product=${id}&name=${encodeURIComponent(firstWord)}`,
        undefined,
        { shallow: true }
      );
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const handleAddToWishlist = async (productId) => {
    await addToWishlist(productId, null, user?.id);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return (
    <div className="mx-auto px-4 sm:px-10 lg:px-16 py-4 text-center rounded bg-neutral border-gray-500">
      {/* Banner Section - Place banner here */}
      <div className="mb-8 p-8 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg text-center">
        <p className="text-gray-500 text-sm italic">Banner Section - Place banner here</p>
      </div>
      
      <Cart />

      {selectedProductId ? (
        <ProductDescription id={selectedProductId} />
      ) : (
        <>
          {error && <div className="text-red-500 mb-4">{error}</div>}

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-5">
            {loading ? (
              <div className="col-span-2 sm:col-span-2 md:col-span-3 lg:col-span-5 flex items-center justify-center py-16">
                <GridLoader color="#16a34a" size={16} margin={4} />
              </div>
            ) : (
              products.slice(startIndex, endIndex).map((product) => (
                <div
                  key={product._id}
                  className="card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transform transition-all duration-300 cursor-pointer mb-6 sm:mb-0"
                  onClick={() => handleProductClick(product._id, product.name)}
                >
                  {/* Image */}
                  {product.images && product.images.length > 0 ? (
                    product.images[0] ? (
                      product.images[0].img ? (
                        <div className="w-full h-48 overflow-hidden p-2 flex justify-center">
                          <Image
                            src={`data:${product.images[0].contentType};base64,${product.images[0].img}`}
                            alt={product.name || "Product"}
                            role="presentation"
                            className="w-full h-48 object-contain"
                            width={100}
                            height={100}
                          />
                        </div>
                      ) : (
                        <div className="w-full h-48 overflow-hidden p-2 flex justify-center">
                          <Image
                            src={product.images[0]}
                            alt={product.name || "Product"}
                            role="presentation"
                            className="rounded-t-md w-full h-full hover:scale-150 transition duration-300 ease-in-out object-contain object-center"
                            width={100}
                            height={100}
                          />
                        </div>
                      )
                    ) : (
                      <div className="w-full h-48 flex items-center justify-center text-gray-400">
                        No Images
                      </div>
                    )
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center text-gray-400">
                      No Images
                    </div>
                  )}

                  {/* Product Details */}
                  <div className="p-4 bottom-0 items-center">
                    <div
                      className="items-center"
                      style={{
                        width: "100%",
                        minHeight: "60px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-start",
                      }}
                    >
                      <p
                        className="text-gray-900 mb-0 text-base"
                        style={{
                          whiteSpace: "nowrap",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          width: "100%",
                        }}
                      >
                        {typeof product.name === "string"
                          ? product.name
                              .toLowerCase()
                              .split(" ")
                              .map(
                                (word) =>
                                  word.charAt(0).toUpperCase() + word.slice(1)
                              )
                              .join(" ")
                          : "Product Name"}
                      </p>

                      <h1
                        className="text-primary font-bold pt-0 text-center"
                        style={{ fontSize: "20px", margin: "0" }}
                      >
                        ৳ {product.price}
                      </h1>
                    </div>

                    <div
                      className="flex justify-center sm:justify-center space-x-2"
                      style={{ marginTop: "0", paddingTop: "0" }}
                    >
                      <button
                        className="w-14 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform bg-primary hover:-translate-y-1 hover:bg-green-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                      >
                        <FaShoppingCart className="text-white text-xl" />
                      </button>
                      <button
                        className="w-14 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform bg-[#FFD700] hover:-translate-y-1 hover:bg-yellow-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToWishlist(product._id);
                        }}
                      >
                        <FaHeart className="text-white text-xl" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex justify-center mt-4">
            <button
              className="btn btn-outline mr-2"
              onClick={prevPage}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <button
              className="btn btn-outline ml-2"
              onClick={nextPage}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TempHome;

