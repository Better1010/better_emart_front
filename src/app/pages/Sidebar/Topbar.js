import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const Topbar = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const router = useRouter();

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

  const handleCategoryClick = (categoryName) => {
    router.push(`/pages/freshdeals/?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="navbar bg-gradient-to-tr from-green-900 via-green-400 to-teal-600 text-white shadow-lg fixed top-[-60px] left-0 w-full hidden md:block">
      <div className="navbar-center flex justify-center py-4">
        <ul className="flex space-x-6">
          {categories.map((category) => (
            <li
              key={category._id}
              className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 text-base"
              onClick={() => handleCategoryClick(category.name)}
            >
              {category.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Topbar;
