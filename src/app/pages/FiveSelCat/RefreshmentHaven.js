import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";
import { FaArrowLeft, FaShoppingCart, FaHeart } from "react-icons/fa";
import Image from "next/image";
import { useCart } from "../Shared/Cart/CartProvider";
import Cart from "../Shared/Cart/Cart";
import ProductDescription from "../productdescription/page";
import bannerImage from "./refreshment_heaven_banner.png";
import addToWishlist from "../Wishlist/addToWishlist";
import { useUser } from "@clerk/nextjs";
import Spinner from "./../../../components/Spinner"; // ✅ added

const RefreshmentHaven = () => {
  const { user } = useUser();
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);
  const itemsPerPage = 10;
  const router = useRouter();
  const { addToCart } = useCart();
  const searchParams = useSearchParams();
  const selectedProductId = searchParams.get("product");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true); // Start loading
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/subcategory-filtered/Refreshment%20Haven`
        );

        // Randomly sort products using sort with a random comparator
        const shuffledProducts = response.data.sort(() => Math.random() - 0.5);

        setProducts(shuffledProducts);
        setTotalPages(Math.ceil(shuffledProducts.length / itemsPerPage));
      } catch (error) {
        console.error("Error fetching Refreshment Haven products:", error);
        setError(`Error fetching Refreshment Haven products: ${error.message}`);
      } finally {
        setLoading(false); // End loading
      }
    };

    fetchProducts();
  }, []);

  const handleAddToWishlist = async (productId) => {
    await addToWishlist(productId, null, user?.id);
  };

  const handleProductClick = (id, productName) => {
    if (typeof productName === "string") {
      router.push(
        `/pages/freshdeals?product=${id}&name=${encodeURIComponent(productName)}`,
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

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goToPage = (page) => setCurrentPage(page);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return (
    <div className="mx-auto p-4 pt-5 mt-5 text-center rounded-xl bg-red-100">
      <div className="text-left mb-5 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Refreshment Haven</h1>
        </div>
        <button
          className="bg-primary text-white font-bold text-lg py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 ease-in-out shadow-md"
          onClick={() =>
            router.push("/pages/freshdeals?subcategory=Refreshment%20Haven")
          }
        >
          See All
        </button>
      </div>

      {/* Banner Image */}
      <div className="mb-5">
        <Image
          src={bannerImage}
          alt="Banner"
          className="w-full rounded-lg"
          style={{ height: "auto", objectFit: "fit" }}
          loading="lazy"
          quality={85}
        />
      </div>
      <Cart />
      {selectedProductId ? (
        <>
          <button onClick={handleBackClick} className="btn btn-secondary mb-4" aria-label="Go back">
            <FaArrowLeft />
          </button>
          <ProductDescription id={selectedProductId} />
        </>
      ) : (
        <>
          {error && <div className="text-red-500">{error}</div>}

          {loading ? (
            // ✅ Spinner instead of skeletons
            <div
              className="flex items-center justify-center"
              style={{ marginTop: "40px", minHeight: "22rem" }}
            >
              <Spinner className="w-16 h-16" />
            </div>
          ) : (
            <div
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
              style={{ marginTop: "40px" }}
            >
              {products.slice(startIndex, endIndex).map((product) => (
                <div
                  key={product._id}
                  className="card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transform transition-all duration-300 cursor-pointer mb-6 sm:mb-0"
                  onClick={() =>
                    handleProductClick(product._id, product.name.split(" ")[0])
                  }
                >
                  {product.images && product.images.length > 0 ? (
                    product.images[0] ? (
                      product.images[0].img ? (
                        <div className="w-40 h-48 overflow-hidden p-2 flex justify-center">
                          <Image
                            src={`data:${product.images[0].contentType};base64,${product.images[0].img}`}
                            alt={product.name}
                            className="w-full h-48 object-contain flex justify-center"
                            width="100"
                            height="100"
                            loading="lazy"
                            placeholder="blur"
                            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAwAB/ji7+WgAAAABJRU5ErkJggg=="
                          />
                        </div>
                      ) : (
                        <div className="w-full h-48 overflow-hidden p-2 flex justify-center">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            className="rounded-t-md w-full h-full hover:scale-150 transition duration-300 ease-in-out object-contain object-center"
                            width="100"
                            height="100"
                            loading="lazy"
                            placeholder="blur"
                            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAwAB/ji7+WgAAAABJRU5ErkJggg=="
                          />
                        </div>
                      )
                    ) : (
                      "No Images"
                    )
                  ) : (
                    "No Images"
                  )}
                  <div className="p-4">
                    <p className="text-gray-900 mb-2 text-base truncate">
                      {product.name
                        .toLowerCase()
                        .split(" ")
                        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(" ")}
                    </p>
                    {/* <span className="text-gray-500 text-sm font-extrabold" style={{ display: 'block', textAlign: 'center' }}>
                      EACH
                    </span> */}
                    <div className="flex justify-center items-center">
                      <h1
                        className="text-primary font-bold"
                        style={{ fontSize: "18px" }}
                      >
                        ৳{product.price}
                      </h1>
                      <span className="text-gray-500 line-through ml-4 mr-0.5 text-sm">
                        ৳{product.storePrice}
                      </span>
                    </div>

                    {/* Buttons Positioned Below Price on Small Screens, Inline on Larger Screens */}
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
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RefreshmentHaven;
