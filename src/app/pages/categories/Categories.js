"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { FaArrowLeft, FaArrowRight, FaChevronCircleLeft, FaChevronCircleRight } from 'react-icons/fa';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = process.env.NEXT_PUBLIC_JWT_TOKEN || 'a0aac42de4f5c299faec7fad1971c62730011fcbd449973eb250b4ae088a6684';

                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/categories`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setCategories(response.data);
                setLoading(false);
            } catch (err) {

                if (err.response) {
                    console.error('Response data:', err.response.data);
                    console.error('Response status:', err.response.status);
                }
                setError('Failed to fetch categories');
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const handleCategoryClick = (category) => {
        router.push(`/pages/subcategories/?category=${encodeURIComponent(category._id)}`);
    };

    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 },
            items: 10,
            partialVisibilityGutter: 40,
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 8,
            partialVisibilityGutter: 30,
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 3,
            partialVisibilityGutter: 20,
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 3,
            partialVisibilityGutter: 10,
        },
    };

    const ButtonGroup = ({ next, previous }) => (
        <>
            <button
                onClick={previous}
                className="absolute left-0 top-2/3 bg-primary text-white transform -translate-y-1/2 z-10 carousel-button p-2 rounded-full shadow-lg"
                aria-label="Scroll categories left"
            >
                           <FaArrowLeft />
            </button>
            <button
                onClick={next}
                className="absolute right-0 top-2/3 bg-primary text-white transform -translate-y-1/2 z-10 carousel-button p-2 rounded-full shadow-lg "
                aria-label="Scroll categories right"
            >
                <FaArrowRight/>
            </button>
        </>
    );

    return (
        <div className="relative mx-auto rounded  bg-white shadow-lg top-[-70px]">
            <div className="text-left mb-5">
                <div className="items-center">
                    <h1 className="text-3xl font-bold">Top Categories</h1>
                    <div style={{ width: '100px', borderBottom: '#50AA1B 8px solid' }}></div>
                    <div style={{ width: '50px', borderBottom: '#FFD200 8px solid' }}></div>
                </div>
                <hr className="border-t-1 border-gray-300 mt-2" />
            </div>
            {error ? (
            <span className="loading loading-ring loading-lg"></span>
            ) : loading ? (
                <div className="flex space-x-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div
                            key={index}
                            className="category-card skeleton cursor-pointer hover:shadow-lg transition-shadow duration-300 bg-gray-100 rounded-lg p-2 text-center"
                        >
                            <div className="skeleton w-24 h-24 mb-2 mx-auto rounded-full"></div>
                            <div className="skeleton h-4 w-3/4 mx-auto rounded"></div>
                        </div>
                    ))}
                </div>
            ) : (
                <Carousel
                    responsive={responsive}
                    infinite
                    autoPlay
                    autoPlaySpeed={3000}
                    customTransition="all .5s"
                    itemClass="carousel-item p-2"
                    containerClass="carousel-container"
                    arrows={false}
                    renderButtonGroupOutside={true}
                    customButtonGroup={<ButtonGroup />}
                >
                    {categories.map((category) => (
                        <div
                            key={category._id}
                            className="category-card cursor-pointer hover:shadow-lg transition-shadow duration-300 bg-gray-100 rounded-lg p-2 text-center"
                            onClick={() => handleCategoryClick(category)}
                        >
                            <div className="image-container mb-2">
                                {category.img && (
                                    <Image
                                        src={category.img}
                                        alt={category.name}
                                        width={100}
                                        height={100}
                                        className="rounded-full object-cover"
                                    />
                                )}
                            </div>
                            <p className="font-semibold text-md">{category.name}</p>
                        </div>
                    ))}
                </Carousel>
            )}
        </div>
    );
};

export default Categories;
