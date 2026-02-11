"use client";
import React, { useState } from 'react';

const NewUserCoupon50 = () => {
  const [copied, setCopied] = useState(false);
  const couponCode = "WELCOME50"; // Update coupon code to reflect the discount

  const handleCopy = () => {
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8" style={{ marginTop: '120px' }}>
      <h1 className="text-4xl font-extrabold text-gray-900 animate__animated animate__fadeIn">Welcome to Better Emart!</h1>
      <div className="bg-white shadow-xl rounded-lg p-8 mt-8 text-center max-w-lg w-full animate__animated animate__slideInUp">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Exclusive New Coupon Just for You!</h2>
        <p className="text-lg text-gray-600 mb-6">Use the coupon code below to get <strong>50 BDT off</strong> your first order:</p>
        <div className="bg-gray-200 text-gray-900 font-mono text-xl px-6 py-4 mt-4 rounded-lg flex justify-between items-center">
          <span>{couponCode}</span>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center"
            onClick={handleCopy}
          >
            {copied ? (
              <span className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12l5 5L20 7" />
                </svg>
                <span>Copied!</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8L17.293 6.707a1 1 0 0 1 1.414 0L20 8M12 16l1.707 1.707a1 1 0 0 0 1.414 0L16 16m-4 0l-1.707 1.707a1 1 0 0 1-1.414 0L8 16m8-4l1.707-1.707a1 1 0 0 0 0-1.414L16 4M8 4l-1.707 1.707a1 1 0 0 1 0 1.414L4 8" />
                </svg>
                <span>Copy</span>
              </span>
            )}
          </button>
        </div>
      </div>
      <a href="https://betteremart.com/" className="mt-6 bg-primary text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300">
        Go to Home
      </a>
      <p className="text-sm text-gray-500 mt-4">
        *Terms and conditions apply. The coupon is valid for a limited time and for your first order only.
      </p>
    </div>
  );
};

export default NewUserCoupon50;
