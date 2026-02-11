// components/FAQ.js
"use client";
import React from 'react';

const FAQ = () => {
    const faqs = [
        {
            question: "What is Better-e-mart?",
            answer: (
                <p className="text-gray-600 text-sm">
                    Better-e-mart is an online platform where individual customers or retailer shop owners can buy products in bulk at a reasonable wholesaler price.
                    We offer a wide range of your favorite international brands, from self-care products to munchies.
                </p>
            ),
        },
        {
            question: "How can I order groceries online?",
            answer: (
                <p className="text-gray-600 text-sm">
                    To order groceries online with Better-e-mart, simply enter your address and go to the "Shops" tab. Browse through your favorite shops, choose your products, and proceed to checkout.
                </p>
            ),
        },
        {
            question: "Is grocery delivery safe?",
            answer: (
                <p className="text-gray-600 text-sm">
                    Yes, your health is our top priority. We practice the highest standards of food hygiene and have introduced contactless delivery to safeguard the health of our customers, riders, and employees.
                </p>
            ),
        },
        {
            question: "What kind of products can I order online?",
            answer: (
                <p className="text-gray-600 text-sm">
                    You can order a wide variety of products, including your favorite late night munchies, snacks. Visit our shops page or enter your address to see all available products.
                </p>
            ),
        },
        {
            question: "How can I pay for Better-e-mart delivery?",
            answer: (
                <p className="text-gray-600 text-sm">
                    You can pay online with your credit or debit card for all orders. Cash on delivery is also available.
                </p>
            ),
        },
        {
            question: "How can I get a voucher for grocery delivery?",
            answer: (
                <p className="text-gray-600 text-sm">
                    We regularly update our deals page with the latest grocery vouchers. Check our Facebook and Instagram for new promotions and vouchers. Download our app for exclusive in-app flash deals!
                </p>
            ),
        },
        {
            question: "What areas do you deliver to?",
            answer: (
                <p className="text-gray-600 text-sm">
                    Better-e-mart delivers to a wide range of areas. Enter your address in the app or website to see if we deliver to your location.
                </p>
            ),
        },
        {
            question: "Can I schedule a delivery for a specific time?",
            answer: (
                <p className="text-gray-600 text-sm">
                    Yes, you can schedule deliveries for a specific time that is convenient for you. During checkout, choose your preferred delivery time slot.
                </p>
            ),
        },
        {
            question: "What should I do if there is an issue with my order?",
            answer: (
                <p className="text-gray-600 text-sm">
                    If there is an issue with your order, please contact our customer service team through the app or website. We are here to help resolve any problems promptly.
                </p>
            ),
        },
        {
            question: "How do I track my order?",
            answer: (
                <p className="text-gray-600 text-sm">
                    You can track your order in real time through the Better-e-mart app or website. Once your order is confirmed, you will receive updates on the status and location of your delivery.
                </p>
            ),
        },
    ];

    return (
        <div className="p-6  shadow-lg rounded-lg w-full mx-auto"  style={{marginTop:'150px'}}>
            <div className="text-left mb-5">
                <div className="flex items-center">

                    <div className="">
                        <h1 className="text-3xl">Frequently Asked Questions</h1>
                        <div style={{ width: '100px', borderBottom: '#50AA1B 8px solid' }}></div>
                        <div style={{ width: '50px', borderBottom: '#FF534D 8px solid' }}></div>
                    </div>
                </div>
                <hr className="border-t-1 border-gray-300 mt-2" />
            </div>
            <div className="join join-vertical w-full rounded-none">
                {faqs.map((faq, index) => (
                    <div key={index} className="collapse collapse-arrow join-item border-base-300 border">
                        <input type="radio" name="my-accordion-4" defaultChecked={index === 0} />
                        <div className="collapse-title ">{faq.question}</div>
                        <div className="collapse-content">
                            {faq.answer}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
