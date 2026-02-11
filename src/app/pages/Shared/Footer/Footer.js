"use client";
import React from "react";
import betteremart from "../../../../images/betteremart.png";
import appStoreImage from "../../../../images/app-store.svg";
import playStoreImage from "../../../../images/play-store.svg";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaCheckCircle,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInfoCircle,
  FaQuestionCircle,
  FaFileContract,
  FaPaperPlane,
} from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="bg-gradient-to-tr from-green-900 via-green-400 to-teal-600 text-black relative overflow-hidden mt-5">
      {/* Main footer */}
      <footer className="relative z-10 container mx-auto px-8 pt-16 pb-2 md:pt-20 md:pb-6">
        {/* First Row - Story of Better and Follow us */}
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:ml-8 lg:ml-20">
          {/* Story of Better */}
          <div className="bg-white bg-opacity-40 backdrop-blur-md p-6 rounded-xl shadow-lg border border-pink-200 hover:scale-105 transition-all duration-300 mx-auto md:mx-0">
            <h6 className="text-xl text-shadow-xl font-bold mb-2">
              Story of <span className="text-3xl text-primary">Better</span>
            </h6>
            <p className="text-slate-600 text-sm mb-4">
              Find out how Better began — and why we're so passionate about
              bringing you a smarter way to shop.
            </p>
            <Link href="https://storyofbetter.netlify.app/">
              <span className="inline-block bg-primary text-white py-2 px-4 rounded-full text-sm font-bold hover:bg-pink-600 cursor-pointer transition-all">
                Explore the Story
              </span>
            </Link>
          </div>

          {/* Follow us */}
          <div className="p-6 md:p-8 lg:p-10 md:ml-0 lg:ml-44 text-center md:text-center lg:text-left w-full md:w-auto">
            <h6 className="text-xl font-extrabold mb-5 whitespace-nowrap">Follow us on</h6>
            <div className="flex justify-center md:justify-center lg:justify-start space-x-4 md:space-x-5 lg:space-x-6 flex-wrap md:flex-nowrap">
              <a
                href="https://www.facebook.com/profile.php?id=61563618074835"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex-shrink-0"
              >
                <FaFacebook className="text-blue-800 hover:text-blue-600 transition-transform duration-300 hover:scale-110 cursor-pointer text-3xl md:text-3xl lg:text-4xl" />
              </a>
              <a
                href="https://www.instagram.com/better_e_mart/?igsh=dGk0bXU2dzFwZ2Q3#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex-shrink-0"
              >
                <FaInstagram className="text-pink-500 hover:text-pink-700 transition-transform duration-300 hover:scale-110 cursor-pointer text-3xl md:text-3xl lg:text-4xl" />
              </a>
              <a
                href="https://wa.me/8801841607099?text=Hello%2C%20I%20have%20a%20question%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex-shrink-0"
              >
                <FaWhatsapp className="text-green-800 hover:text-green-600 transition-transform duration-300 hover:scale-110 cursor-pointer text-3xl md:text-3xl lg:text-4xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Second Row - 3 Column Grid */}
        <div className="flex justify-center ml-10">
          <div className="grid md:grid-cols-3 gap-16 max-w-7xl">
            {/* Company */}
            <div className="text-start">
              <h6 className="text-xl font-extrabold mb-4">Company</h6>
              <div className="flex items-start space-x-3 mb-2">
                <FaInfoCircle className="text-yellow-300 text-xl w-5 mt-1 flex-shrink-0" />
                <a
                  href="/pages/AboutUs"
                  className="text-white hover:text-pink-600 font-sans text-lg"
                >
                  About us
                </a>
              </div>

              <div className="flex items-start space-x-3 mb-2">
                <FaQuestionCircle className="text-purple-300 text-xl w-5 mt-1 flex-shrink-0" />
                <a
                  href="/pages/FAQ"
                  className="text-white hover:text-pink-600 text-lg"
                >
                  Frequently Asked Questions
                </a>
              </div>

              <div className="flex items-start space-x-3 mb-2">
                <FaFileContract className="text-blue-300 text-xl w-5 mt-1 flex-shrink-0" />
                <a
                  href="/pages/Terms"
                  className="text-white hover:text-pink-600 text-lg"
                >
                  Terms and Conditions
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <FaPaperPlane className="text-amber-500 text-xl w-5 mt-1 flex-shrink-0" />
                <a
                  href="/pages/Contact"
                  className="text-white hover:text-pink-600 text-lg"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Contact */}
            <div className="text-start">
              <h6 className="text-xl font-extrabold mb-4">Contact</h6>
              <div className="flex items-start space-x-3 mb-3">
                <FaMapMarkerAlt className="text-pink-500 text-xl w-5 mt-1 flex-shrink-0" />
                <span className="text-white text-lg">Farm Cottage, Al Amin Baria, P.O, 2103, P.S Chandgoan,
                  Chattogram.
                </span>
              </div>
              <div className="flex items-start space-x-3 mb-3">
                <FaPhone className="text-red-600 text-xl w-5 mt-1 flex-shrink-0" />
                <span className="text-white text-lg">+8801841607099</span>
              </div>
              <div className="flex items-start space-x-3">
                <FaEnvelope className="text-yellow-200 text-xl w-5 mt-1 flex-shrink-0" />
                <a
                  href="https://mail.google.com/mail/?view=cm&to=emartbetter@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-lg hover:underline hover:text-yellow-300"
                >
                  emartbetter@gmail.com
                </a>
              </div>
            </div>

            {/* Promise */}
            <div className="text-start">
              <h6 className="text-xl font-extrabold mb-4">Our Promise</h6>
              <div className="flex items-start space-x-3 mb-3">
                <FaCheckCircle className="text-orange-200 text-xl w-5 mt-1 flex-shrink-0" />
                <span className="text-white text-lg">Authentic Products</span>
              </div>
              <div className="flex items-start space-x-3">
                <FaShieldAlt className="text-blue-700 text-xl w-5 mt-1 flex-shrink-0" />
                <span className="text-white text-lg">Original Guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Section (Socials and Copyright) */}
        <div className="mt-0 w-full text-sm relative flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="w-full text-center mt-8 md:mt-20">
            <p className="font-bold">
              &copy; {new Date().getFullYear()} Better-e-Mart. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
