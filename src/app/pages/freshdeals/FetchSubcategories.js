"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";

const FetchSubcategories = () => {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [error, setError] = useState(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get the category ID from searchParams
  const categoryId = searchParams.get("category");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/categories`);
        setCategories(response.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setError("Error fetching categories.");
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchSubcategories = async () => {
      if (!categoryId) return;

      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/subcategories/category/${categoryId}`);
        setSubcategories(response.data);
      } catch (err) {
        console.error("Error fetching subcategories:", err);
        setError("Error fetching subcategories.");
      }
    };

    fetchSubcategories();
  }, [categoryId]);

  return (
    <div className="p-4">
      {error && <p className="text-red-500">{error}</p>}
      <div className="mb-4">
        <h3 className="font-bold text-lg mb-2">Select a Category:</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category._id}
              className="btn btn-primary rounded-lg py-2 px-4"
              onClick={() => router.push(`?sucategory=${category._id}`)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-bold text-lg mb-2">Subcategories:</h3>
        <div className="flex flex-wrap gap-2">
          {subcategories.length > 0 ? (
            subcategories.map((subcat) => (
              <button
                key={subcat._id}
                className="btn btn-secondary rounded-lg py-2 px-4"
                onClick={() => router.push(`?subcategory=${encodeURIComponent(subcat.name)}`)}
              >
                {subcat.name}
              </button>
            ))
          ) : (
            <p className="text-gray-500">No subcategories available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FetchSubcategories;
