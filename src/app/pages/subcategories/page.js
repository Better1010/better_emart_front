"use client";
import React, { useEffect, useState, Suspense } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '../Navbar/Navbar';
import Footer from '../Shared/Footer/Footer';
import Image from "next/image";

const SubcategoriesContent = () => {
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const searchParams = useSearchParams();
    const category = searchParams.get('category');

    useEffect(() => {
        const fetchSubcategories = async () => {
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/subcategories/category/${encodeURIComponent(category)}`);
                setSubcategories(response.data);
            } catch (err) {
                console.error('Error fetching subcategories:', err);
                setError('Error fetching subcategories');
            } finally {
                setLoading(false);
            }
        };

        if (category) {
            fetchSubcategories();
        }
    }, [category]);

    const getColorForCategory = (index) => {
        const colors = ['bg-blue-200', 'bg-green-200', 'bg-yellow-200', 'bg-purple-200']; // Example colors, add more as needed
        return colors[index % colors.length];
    };

    if (loading) {
        return <span className="loading loading-dots loading-lg"></span>;
    }

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border border-gray-300 rounded-lg shadow-md mb-10 p-10">

            {subcategories.map((subcategory, index) => (
                <Link
                    key={subcategory.id}
                    href={`/pages/freshdeals?subcategory=${encodeURIComponent(subcategory.name)}`}
                    passHref
                >
                    <div className={`border border-gray-300 rounded-lg p-4 shadow-lg hover:bg-gray-100 cursor-pointer transition duration-300 ease-in-out ${getColorForCategory(index)} flex items-center`}>
                        <Image
                            src={subcategory.img} // Assuming the field in your database is `img` for image URLs
                            alt={subcategory.name}
                            className="object-cover rounded-lg mr-4" // Small image size with margin-right for spacing
                            width={40}
                            height={40}
                        />
                        <h2 className="text-md font-semibold">{subcategory.name}</h2>
                    </div>
                </Link>
            ))}
        </div>
    );
};

const Subcategories = () => {
    return (
        <>
            <div className="container mx-auto my-10 p-5" style={{ marginTop: '150px' }}>
                <h1 className="text-2xl font-bold mb-6 text-center">Subcategories</h1> {/* Subcategory Heading */}
                <Suspense fallback={<div className="text-center">Loading subcategories...</div>}>
                    <SubcategoriesContent />
                </Suspense>
            </div>
        </>
    );
};

export default Subcategories;
