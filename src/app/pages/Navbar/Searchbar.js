import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FaSearch } from 'react-icons/fa';
import Fuse from 'fuse.js';
import Image from "next/image";

// Helper function to normalize strings
const normalizeString = (str) => {
  return str
    .toLowerCase() // Convert to lowercase
    .replace(/[()]/g, '') // Remove parentheses
    .replace(/[^a-zA-Z0-9 ]/g, '') // Remove special characters
    .replace(/\s+/g, ' ') // Replace multiple spaces with a single space
    .trim(); // Trim leading and trailing spaces
};

const Searchbar = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [products, setProducts] = useState([]);
  const router = useRouter();
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const [fuse, setFuse] = useState(null);

  // Debugging: Log initial state
  // console.log("Initial Query:", query);
  // console.log("Initial Suggestions:", suggestions);
  // console.log("Initial Products:", products);
  // console.log("Initial Fuse:", fuse);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/search-products`);
        //console.log("API Response:", response); // Log the raw response

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        //console.log("Parsed Data:", data); // Log the parsed JSON data

        const normalizedProducts = data
          .filter((product) => product.name && Array.isArray(product.images) && product.images[0])
          .map((product) => ({
            ...product,
            normalizedName: normalizeString(product.name),
          }));
        //console.log("Normalized Products:", normalizedProducts); // Log normalized products

        const filteredProducts = normalizedProducts.filter((product) => product.showProduct === "On");
        setProducts(filteredProducts);

        const fuseInstance = new Fuse(filteredProducts, {
          keys: ['normalizedName'],
          threshold: 0.2,
          distance: 200,
          minMatchCharLength: 2,
          shouldSort: true,
        });
        //console.log("Fuse Instance:", fuseInstance); // Log the Fuse instance
        setFuse(fuseInstance);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() && fuse) {
      //console.log("Fuse Instance Before Search:", fuse); // Log the Fuse instance
      const normalizedQuery = normalizeString(value);
      //console.log("Normalized Query:", normalizedQuery); // Log the normalized query
      const fuzzyResults = fuse.search(normalizedQuery);
      //console.log("Fuzzy Results:", fuzzyResults); // Log the search results
      const filteredSuggestions = fuzzyResults.map((result) => result.item);
      setSuggestions(filteredSuggestions);

      const url = new URL(window.location.href);
      const hasBasket = url.searchParams.has('basket');
      router.push(`/pages/freshdeals?q=${encodeURIComponent(value.trim())}${hasBasket ? '&basket' : ''}`);
    } else {
      setSuggestions([]);
      const url = new URL(window.location.href);
      const hasBasket = url.searchParams.has('basket');
      router.push(`/pages/freshdeals${hasBasket ? '?basket' : ''}`);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const firstTwoWords = suggestion.name.split(' ').slice(0, 2).join(' ');
    const encodedQuery = encodeURIComponent(firstTwoWords);
    setQuery(firstTwoWords);
    setSuggestions([]);

    const url = new URL(window.location.href);
    const hasBasket = url.searchParams.has('basket');
    router.push(`/pages/freshdeals?q=${encodedQuery}${hasBasket ? '&basket' : ''}`);
  };

  const handleClickOutside = (event) => {
    if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
      setSuggestions([]);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      const url = new URL(window.location.href);
      const hasBasket = url.searchParams.has('basket');
      router.push(`/pages/freshdeals?q=${encodeURIComponent(query)}${hasBasket ? '&basket' : ''}`);
      setSuggestions([]);
    }
  };

  const handleSearchButtonClick = () => {
    const url = new URL(window.location.href);
    const hasBasket = url.searchParams.has('basket');
    router.push(`/pages/freshdeals?q=${encodeURIComponent(query)}${hasBasket ? '&basket' : ''}`);
    setSuggestions([]);
  };

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <div className="flex items-center space-x-2">
        <input
          ref={inputRef}
          type="text"
          className="input input-bordered rounded-full input-primary w-full"
          placeholder="Search for products....."
          value={query}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
        />
        <button
          className="btn btn-primary rounded-full hover:bg-green-700"
          onClick={handleSearchButtonClick}
          aria-label="Search"
        >
          <FaSearch className="text-white" />
        </button>
      </div>
      {suggestions.length > 0 && (
        <ul className="absolute w-full bg-white border border-gray-300 mt-1 rounded shadow-lg z-10 max-h-[500px] overflow-y-auto hide-scrollbar">
          {suggestions.map((suggestion, index) => {
            // console.log("Rendering Suggestion:", suggestion); // Log the suggestion object
            return (
              <li
                key={index}
                className="p-4 flex items-center space-x-4 cursor-pointer hover:bg-gray-200"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <Image
                  src={suggestion.images[0] || "/placeholder-image.jpg"} // Fallback to a placeholder image
                  alt={suggestion.name}
                  className="w-12 h-12 object-cover rounded"
                  width={48}
                  height={48}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PC9zdmc+"
                  loading="lazy"
                />
                <div className="text-sm">
                  <p className="font-semibold">{suggestion.name}</p>
                  <p className="text-gray-500 text-xs">Price: {suggestion.price} ৳</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Searchbar;