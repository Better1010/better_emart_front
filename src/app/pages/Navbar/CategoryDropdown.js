"use client";
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const CategoryDropdown = () => {
  const [categories, setCategories] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/categories`);
        setCategories(response.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('Error fetching categories');
      }
    };

    fetchCategories();
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCategoryClick = (categoryName) => {
    router.push(`/pages/freshdeals/?category=${encodeURIComponent(categoryName)}`);
    setIsOpen(false);
  };

  return (
    <div 
      ref={dropdownRef}
      className="relative"
    >
      {/* Dropdown Trigger */}
      <button 
        className="flex items-center space-x-2 px-4 py-2 bg-primary text-white hover:bg-green-700 transition-colors duration-300 text-base font-medium rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>Categories</span>
        <svg 
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Content */}
      {isOpen && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 min-[900px]:left-0 min-[900px]:transform-none mt-2 w-80 md:w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-[10000]">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Product Categories</h3>
            <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto hide-scrollbar">
              {categories.map((category) => (
                <button
                  key={category._id}
                  onClick={() => handleCategoryClick(category.name)}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-left w-full"
                >
                  {category.img && (
                    <Image
                      src={category.img}
                      alt={category.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover flex-shrink-0"
                    />
                  )}
                  <span className="text-gray-700 font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryDropdown;
