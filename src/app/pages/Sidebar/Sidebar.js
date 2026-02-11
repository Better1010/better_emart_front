import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";

const Sidebar = ({ open, toggleSidebar }) => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/categories`);
        setCategories(response.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setError("Error fetching categories");
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    router.push(`/pages/freshdeals/?category=${encodeURIComponent(categoryName)}`);
    toggleSidebar();
  };

  // When not open, render nothing at all (no backdrop, no sliver)
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={toggleSidebar} />

      {/* Sidebar */}
      <aside className="fixed top-0 left-0 z-50 h-full w-56 bg-white shadow-lg flex flex-col">
        {/* Sticky header */}
        <div className="sticky top-0 z-10 bg-white pt-16 px-3 pb-3 border-b flex items-center justify-between">
          <h2 className="text-xl font-bold text-primary">Categories</h2>
          <button
            aria-label="Close"
            onClick={toggleSidebar}
            className="p-2 rounded hover:bg-gray-200"
          >
            <FaTimes />
          </button>
        </div>

        {/* Scrollable list */}
        <ul className="flex-1 overflow-y-auto hide-scrollbar px-2 py-3 space-y-3">
          {error && <li className="text-red-500">{error}</li>}
          {categories.map((category) => (
            <li key={category._id} className="border-b border-gray-200 pb-1">
              <button
                className={`w-full flex items-center text-left cursor-pointer ${
                  selectedCategory === category.name
                    ? "bg-primary text-white"
                    : "text-gray-700 hover:text-gray-900"
                }`}
                onClick={() => handleCategoryClick(category.name)}
              >
                <Image
                  className="rounded-lg"
                  src={category.img}
                  width={30}
                  height={30}
                  alt={category.name}
                />
                <span className="text-sm font-bold pl-2">{category.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
