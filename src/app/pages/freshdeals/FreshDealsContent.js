"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  FaArrowLeft,
  FaShoppingCart,
  FaHeart,
  FaGift,
  FaCheck,
} from "react-icons/fa";
import Image from "next/image";
import { useCart } from "../Shared/Cart/CartProvider";
import Cart from "../Shared/Cart/Cart";
import ProductDescription from "../productdescription/page";
import addToWishlist from "../Wishlist/addToWishlist";
import { useUser } from "@clerk/nextjs";
import FetchSubcategories from "./FetchSubcategories";
import giftBasket from "../../../images/gift_basket1.png";
import { GridLoader } from "react-spinners"; // ✅ added

const FreshDealsContent = () => {
  const { user } = useUser();
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true); // loading state
  const [error, setError] = useState(null);
  const itemsPerPage = 25;
  const router = useRouter();
  const { addToCart } = useCart();
  const searchParams = useSearchParams();
  const selectedProductId = searchParams.get("product");
  const query = searchParams.get("q");
  const subcategory = decodeURIComponent(searchParams.get("subcategory") || "");
  const category = decodeURIComponent(searchParams.get("category") || "");
  const showBasketButton = searchParams.has("basket");
  const showBaskets = searchParams.has("basket");

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState({});
  const [expandedCategory, setExpandedCategory] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/products`;

        if (subcategory) {
          url += `/subcategory/${encodeURIComponent(subcategory)}`;
        } else if (category) {
          url += `/category/${encodeURIComponent(category)}`;
        } else if (query) {
          url += `?q=${encodeURIComponent(query)}`;
        }

        const response = await axios.get(url);

        const filteredProducts = response.data.filter(
          (product) => product.showProduct === "On"
        );

        const randomLetter = String.fromCharCode(
          65 + Math.floor(Math.random() * 26)
        );

        const sortedProducts = filteredProducts.sort((a, b) => {
          const nameA = a.name.toUpperCase();
          const nameB = b.name.toUpperCase();
          const startsWithA = nameA.startsWith(randomLetter);
          const startsWithB = nameB.startsWith(randomLetter);
          if (startsWithA && !startsWithB) return -1;
          if (!startsWithA && startsWithB) return 1;
          return nameA.localeCompare(nameB);
        });

        setProducts(sortedProducts);
        setTotalPages(Math.ceil(sortedProducts.length / itemsPerPage));
      } catch (error) {
        setError(`Error fetching products: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [query, subcategory, category]);

  useEffect(() => {
    const fetchCategoriesAndSubcategories = async () => {
      try {
        if (!subcategory) return;

        const subcategoryResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/subcategoriesByName?name=${subcategory}`
        );

        if (subcategoryResponse.data.length === 0) {
          setError("Subcategory not found.");
          return;
        }

        const categoryId = subcategoryResponse.data[0]?.category;
        if (!categoryId) {
          setError("Category not found for the selected subcategory");
          return;
        }

        const subcategoriesResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/subcategories/category/${categoryId}`
        );

        setCategories([
          { _id: categoryId, name: subcategoryResponse.data[0]?.categoryName },
        ]);

        setSubcategories((prev) => ({
          ...prev,
          [categoryId]: subcategoriesResponse.data,
        }));
      } catch {
        setError("Error fetching categories or subcategories");
      }
    };
    fetchCategoriesAndSubcategories();
  }, [subcategory]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, subcategory]);

  const handleProductClick = (id, productName) => {
    const currentParams = new URLSearchParams(window.location.search);
    if (typeof productName === "string") {
      const firstWord = productName.split(" ")[0];
      currentParams.set("product", id);
      currentParams.set("name", encodeURIComponent(firstWord));
      if (!currentParams.has("basket")) currentParams.delete("basket");
      router.push(`?${currentParams.toString()}`, undefined, { shallow: true });
    }
  };

  const handleBackClick = () => {
    router.push("/", undefined, { shallow: true });
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const handleAddToBasket = (product) => {
    const updatedProduct = { ...product, name: `${product.name} (basket)` };
    addToCart(updatedProduct, 1);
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

  const baskets = [
    {
      _id: "68a68461eb51e6fb9fb8ba69",
      name: "Small Basket",
      description: "14 X 14 INCH",
      price: 500,
      costPerUnit: 300,
      images: [giftBasket],
    },
    {
      _id: "68a684a6eb51e6fb9fb8ba6a",
      name: "Medium Basket",
      description: "16 X 16 INCH",
      price: 750,
      costPerUnit: 550,
      images: [giftBasket],
    },
    {
      _id: "68a684e5f560cef760cb3eff",
      name: "Large Basket",
      description: "18 X 18 INCH",
      price: 1000,
      costPerUnit: 800,
      images: [giftBasket],
    },
  ];

  return (
    <div className="mx-auto px-4 sm:px-10 lg:px-16 py-4 text-center rounded bg-neutral border-gray-500">
      <div className="text-left flex justify-between items-center">
        <div className="breadcrumbs text-sm">
          <ul>
            <button
              onClick={handleBackClick}
              className="btn bg-primary text-white mb-1 mr-5 flex items-center justify-center"
            >
              <FaArrowLeft className="text-white" />
            </button>

            <li className="font-extrabold text-lg">
              <Link href="/">Home</Link>
            </li>

            {category && (
              <li className="font-extrabold text-lg">
                <Link
                  href={`/pages/freshdeals/?category=${encodeURIComponent(
                    category
                  )}`}
                >
                  {category}
                </Link>
              </li>
            )}

            {subcategory && (
              <li className="font-extrabold text-lg">
                <Link
                  href={`/pages/freshdeals/?subcategory=${encodeURIComponent(
                    subcategory
                  )}`}
                >
                  {subcategory}
                </Link>
              </li>
            )}

            {selectedProductId && (
              <li className="font-extrabold text-lg">
                {decodeURIComponent(searchParams.get("name") || "")}
              </li>
            )}
          </ul>
        </div>
      </div>

      {showBaskets && (
        <div className="p-3 mb-12">
          <h1 className="text-2xl font-extrabold text-center mb-10 text-black">
            🎉 Make It Yours: — Choose Your Fun-Filled Basket Today!
          </h1>
          <div className="grid grid-cols-3 gap-2 place-items-center">
            {baskets.map((basket) => (
              <div
                key={basket._id}
                className="bg-white w-36 md:w-48 lg:w-56 p-3 text-center rounded-lg transition-all transform hover:-translate-y-1 hover:scale-105 duration-200"
              >
                <div className="relative">
                  <Image
                    src={basket.images[0]}
                    alt={basket.name}
                    className="rounded-t-md w-full h-full hover:scale-110 transition duration-300 ease-in-out object-contain object-center"
                    width={120}
                    height={120}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAwAB/ji7+WgAAAABJRU5ErkJggg=="
                  />
                </div>
                <h2 className="text-xs md:text-sm lg:text-base font-semibold text-rose-700 mt-1">
                  {basket.name}
                </h2>
                <p className="text-gray-500 text-[10px] md:text-xs italic">
                  {basket.description}
                </p>
                <p className="text-primary font-extrabold text-xs md:text-sm mt-1">
                  {basket.price} ৳
                </p>
                <button
                  onClick={() => handleAddToCart(basket)}
                  className="bg-primary text-white py-0.5 px-2 md:py-1 md:px-3 rounded-full text-xs md:text-sm mt-2 hover:bg-green-700 hover:scale-105 transform transition-all duration-300 shadow flex justify-center items-center gap-1 mx-auto"
                >
                  <FaCheck className="text-[10px] md:text-xs" /> Choose
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <Cart />

      {selectedProductId ? (
        <ProductDescription id={selectedProductId} />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-5">
            {loading ? (
              // ✅ GridLoader instead of skeleton cards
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
                            alt=""
                            role="presentation"
                            className="w-full h-48 object-contain"
                            width="100"
                            height="100"
                          />
                        </div>
                      ) : (
                        <div className="w-full h-48 overflow-hidden p-2 flex justify-center">
                          <Image
                            src={product.images[0]}
                            alt=""
                            role="presentation"
                            className="rounded-t-md w-full h-full hover:scale-150 transition duration-300 ease-in-out object-contain object-center"
                            width="100"
                            height="100"
                          />
                        </div>
                      )
                    ) : (
                      "No Images"
                    )
                  ) : (
                    "No Images"
                  )}

                  {/* Product Details */}
                  <div className="p-4 bottom-0 items-center ">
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
                      {showBasketButton ? (
                        <button
                          className="relative overflow-hidden rounded-full py-3 px-6 bg-primary text-white transition-all transform hover:scale-105 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#50AA1B]"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToBasket(product);
                          }}
                        >
                          <FaGift className="text-xl" />
                          <span className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-30 transition-opacity rounded-full"></span>
                        </button>
                      ) : (
                        <>
                          <button
                            className="w-14 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform bg-primary hover:-translate-y-1 hover:bg-green-700"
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
                              addToWishlist(product._id, null, user?.id);
                            }}
                            aria-label={`Add ${product.name} to wishlist`}
                          >
                            <FaHeart className="text-white text-xl" />
                          </button>
                        </>
                      )}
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
              aria-label="Go to previous page"
            >
              Previous
            </button>
            <button
              className="btn btn-outline ml-2"
              onClick={nextPage}
              disabled={currentPage === totalPages}
              aria-label="Go to next page"
            >
              Next
            </button>
          </div>
        </>
      )}

      <div className="flex flex-wrap justify-center mt-4">
        {Object.keys(subcategories).map((categoryId) => (
          <div key={categoryId} className="mb-4">
            <h3 className="font-bold text-lg mb-2">
              {categories.find((cat) => cat._id === categoryId)?.name ||
                "Explore More"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {subcategories[categoryId]?.map((subcat) => (
                <button
                  key={subcat._id}
                  className="btn btn-secondary rounded-lg py-2 px-4"
                  onClick={() =>
                    router.push(
                      `?subcategory=${encodeURIComponent(subcat.name)}`
                    )
                  }
                >
                  {subcat.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FreshDealsContent;
