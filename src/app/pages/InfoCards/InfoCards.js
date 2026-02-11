import React, { useEffect, useState } from 'react';
import { FaClock, FaMoneyBill, FaShoppingCart, FaTag, FaHeadset } from 'react-icons/fa';

const InfoCards = () => {
    const [productCount, setProductCount] = useState(0);

    useEffect(() => {
        const fetchProductCount = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`);
                const data = await response.json();
                setProductCount(data.length); // Assuming the API returns an array of products
            } catch (error) {
                // Handle error if needed
            }
        };

        fetchProductCount();
    }, []);

    const cards = [
        {
            icon: <FaShoppingCart className="h-8 w-8 text-blue-500" />, // Increased size
            title: `${productCount}+ products to shop from`,
        },
        {
            icon: <FaMoneyBill className="h-8 w-8 text-green-500" />, // Increased size
            title: "Pay after receiving products",
        },
        {
            icon: <FaTag className="h-8 w-8 text-red-500" />, // Increased size
            title: "Get offers that Save Money",
        },
        {
            icon: <FaHeadset className="h-8 w-8 text-purple-500" />, // Increased size
            title: "Customer Support: 9am to 9pm",
        },
    ];

    return (
        <div className="flex justify-center mt-6 sm:mt-6 md:mt-4 lg:-mt-10 mb-14">
            <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 text-center">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="card shadow-md compact bg-base-100 hover:shadow-lg transition-shadow duration-300 p-3 flex items-center"
                    >
                        <div className="icon mr-2">{card.icon}</div>
                        <div className="text-xl sm:text-lg font-sans">{card.title}</div> {/* Increased font size */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InfoCards;
