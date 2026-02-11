"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import betteremart from "../../../images/betteremart.png";
import {
  FaUser,
  FaBars,
  FaTimes,
  FaRegHeart,
  FaShoppingCart,
} from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import Link from "next/link";
import Searchbar from "./Searchbar";
import CategoryDropdown from "./CategoryDropdown";
import { useCartState } from "../Shared/Cart/CartProvider";
import { UserButton, SignInButton, useUser } from "@clerk/nextjs";
import userImage from "../../../images/user.png";
import Cart from "../Shared/Cart/Cart";
import Sidebar from "../Sidebar/Sidebar";

const Navbar = () => {
  const { isCartOpen, toggleCart, itemCount } = useCartState();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isSignedIn, user } = useUser();
  const [wishlistLength, setWishlistLength] = useState(0);
  const sidebarRef = useRef(null);

  // Shared classes for consistent size/hover across icons
  const iconButton =
    "relative group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full cursor-pointer transition duration-150 ease-in-out hover:bg-gray-100";
  const badge =
    "absolute -top-0.5 -right-0 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-red-600 text-white leading-none ring-2 ring-white shadow font-extrabold text-sm sm:text-base";

  useEffect(() => {
    if (isSignedIn && user) {
      // Initial fetch
      fetchWishlistLength(user.id);
      
      // Listen for wishlist updates
      const handleWishlistUpdate = (event) => {
        if (event.detail.userId === user.id) {
          setWishlistLength(event.detail.count);
        }
      };
      
      window.addEventListener('wishlistUpdated', handleWishlistUpdate);
      
      return () => {
        window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
      };
    } else {
      setWishlistLength(0);
    }
  }, [isSignedIn, user]);

  const fetchWishlistLength = async (userId) => {
    try {
      // Get wishlist from localStorage
      const wishlistData = localStorage.getItem(`wishlist_${userId}`);
      if (wishlistData) {
        const wishlist = JSON.parse(wishlistData);
        setWishlistLength(wishlist.length);
      } else {
        setWishlistLength(0);
      }
    } catch (error) {
      console.error("Error fetching wishlist length:", error);
      setWishlistLength(0);
    }
  };

  const toggleSidebar = () => setIsSidebarOpen((p) => !p);

  const handleClickOutside = (event) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    if (isSidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSidebarOpen]);

  return (
    <>
      <Cart isOpen={isCartOpen} toggleCart={toggleCart} />

      {/* Sidebar (mobile) */}
      <div
        ref={sidebarRef}
        className={`fixed inset-0 bg-base-100 w-48 transition-transform transform z-[1000] duration-500 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar open={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Navbar Container - Fixed Height */}
      <div className="w-full h-20 sm:h-24 md:h-24 lg:h-24 xl:h-28 bg-base-100 shadow-lg pt-1 sm:pt-1.5 lg:pt-0 pb-1 sm:pb-1.5 lg:pb-2 px-2 sm:px-4 lg:px-8 relative z-50 overflow-visible">
        {/* Main Navbar - Fixed Height */}
        <div className="w-full h-20 sm:h-24 md:h-24 lg:h-24 xl:h-28 bg-base-100 flex items-center overflow-visible">
          <div className="w-full h-full flex items-center gap-2 sm:gap-3 lg:gap-4">
            {/* Left: burger (mobile) + logo + category button */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 h-full overflow-visible">
              {/* Burger only on mobile (up to 900px) */}
              <button
                type="button"
                className={`lg:hidden p-2 rounded hover:bg-gray-100 z-[1100] ${
                  isSidebarOpen ? "hidden" : ""
                }`}
                onClick={toggleSidebar}
                aria-label="Open menu"
                aria-expanded={isSidebarOpen}
                title="Menu"
              >
                <FaBars className="text-xl" />
              </button>

              <Link href="/" className="flex items-center flex-shrink-0 h-full py-1">
                <Image
                  src={betteremart}
                  alt="betteremart"
                  width={480}
                  height={240}
                  priority
                  className="h-full w-auto object-contain"
                  style={{ maxHeight: '100%', minHeight: '60px' }}
                />
              </Link>

              {/* Category Button - visible only above 900px, beside logo */}
              <div className="hidden lg:flex items-center flex-shrink-0 h-full ml-4 xl:ml-6 relative z-[100]">
                <CategoryDropdown />
              </div>
            </div>

            {/* Center: Searchbar (centered, only visible above 900px) */}
            <div className="hidden lg:flex items-center justify-center flex-1 h-full px-2 xl:px-4 min-w-0 overflow-visible">
              <div className="w-full max-w-md xl:max-w-lg 2xl:max-w-xl">
                <Searchbar />
              </div>
            </div>

            {/* Right: icons - always visible, never shrink */}
            <div className="flex items-center gap-2 sm:gap-2 flex-shrink-0 h-full ml-auto" style={{ marginRight: 'calc(0.5rem - 8px)' }}>
              {/* Wishlist */}
              <Link
                href="/pages/Wishlist"
                className={iconButton}
                aria-label="Wishlist"
                title="Wishlist"
              >
                <FaRegHeart className="text-primary flex-shrink-0 text-2xl sm:text-3xl lg:text-4xl" />
                <span className={badge}>{wishlistLength}</span>
              </Link>

              {/* Cart */}
              <button
                type="button"
                className={iconButton}
                onClick={toggleCart}
                aria-label="Cart"
                title="Cart"
              >
                <FaShoppingCart className="text-primary flex-shrink-0 text-2xl sm:text-3xl lg:text-4xl" />
                <span className={badge}>{itemCount}</span>
              </button>

              {/* Profile / Login */}
              {isSignedIn ? (
                <div className="flex items-center gap-2 flex-shrink-0 h-full ml-2 sm:ml-3 lg:ml-4">
                  <UserButton 
                    appearance={{
                      elements: {
                        avatarBox: "w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12",
                        userButtonPopoverCard: "bg-white shadow-lg border border-gray-200",
                        userButtonPopoverActionButton: "hover:bg-green-50",
                        userButtonPopoverFooter: "hidden"
                      }
                    }}
                    afterSignOutUrl="/"
                  >
                    <UserButton.MenuItems>
                      <UserButton.Link
                        label="Track Orders"
                        labelIcon={<TbTruckDelivery className="w-4 h-4" />}
                        href="/pages/tracking"
                      />
                    </UserButton.MenuItems>
                  </UserButton>
                </div>
              ) : (
                <div className="ml-2 sm:ml-3 lg:ml-4">
                  <SignInButton mode="modal">
                    <button className="bg-primary font-sans text-white hover:bg-green-700 rounded-md px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 text-sm sm:text-base lg:text-lg flex-shrink-0 whitespace-nowrap h-10 sm:h-11 lg:h-12">
                      Sign In
                    </button>
                  </SignInButton>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile: Searchbar only (below the row, up to 900px) */}
        <div className="w-full lg:hidden px-2 sm:px-4 py-2 bg-base-100">
          <Searchbar />
        </div>
      </div>
    </>
  );
};

export default Navbar;
