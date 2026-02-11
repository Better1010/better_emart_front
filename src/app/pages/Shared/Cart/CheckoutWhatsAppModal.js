"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { useCart } from "./CartProvider";
import { clearCart, saveCart } from "./cartService";
import { useUser } from "@clerk/nextjs";

const vatRate = 0.05;
const platformFee = 10;
const basketIds = [
  "68a68461eb51e6fb9fb8ba69",
  "68a684a6eb51e6fb9fb8ba6a",
  "68a684e5f560cef760cb3eff",
];
const whatsappDisplayNumber = "+8801841607099";
const whatsappInternationalNumber = "+8801841607099";

const generateOrderID = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `odr${crypto.randomUUID().replace(/-/g, "").substring(0, 8)}`;
  }
  return `odr${Math.random().toString(36).substring(2, 10)}`;
};

const CheckoutWhatsAppModal = ({ isOpen, onClose, cartItems, totalPrice }) => {
  const { user } = useUser();
  const { clearCartItems } = useCart();

  const [orderId, setOrderId] = useState(generateOrderID());
  const [shippingInfo, setShippingInfo] = useState({
    name: "",
    location: "",
    phoneNumber: "",
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setOrderId(generateOrderID());
      if (user) {
        setShippingInfo((prev) => ({
          ...prev,
          name: prev.name || user.fullName || "",
        }));
      }
    }
  }, [isOpen, user]);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  const parsedTotalPrice = useMemo(
    () => (Number(totalPrice) > 0 ? Number(totalPrice) : 0),
    [totalPrice]
  );

  const hasBasket = useMemo(
    () => cartItems.some((item) => basketIds.includes(item._id)),
    [cartItems]
  );

  const vat = hasBasket ? 0 : Math.round(parsedTotalPrice * vatRate);
  const fee = hasBasket ? 0 : platformFee;
  const deliveryCharge = 100;
  const totalBeforeExtras = parsedTotalPrice + vat + fee + deliveryCharge;
  const grandTotal = totalBeforeExtras;

  const handleClose = () => {
    setAgreedToTerms(false);
    setIsPlacingOrder(false);
    onClose?.();
  };

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }
  
    if (!shippingInfo.name || !shippingInfo.phoneNumber || !shippingInfo.location) {
      alert("Please provide all required shipping information.");
      return;
    }
  
    if (!agreedToTerms) {
      alert("Please agree to the terms and conditions before placing order.");
      return;
    }
  
    setIsPlacingOrder(true);
  
    try {
      const userEmail = user?.primaryEmailAddress?.emailAddress || "Not provided";
  
      const productsList = cartItems
        .map(
          (item) =>
            `• ${item.name} (Qty: ${item.quantity}) - ৳${item.price}`
        )
        .join("\n");
  
      const whatsappMessage = [
        `Order ID: ${orderId}`,
        `Customer Name: ${shippingInfo.name}`,
        `Phone: ${shippingInfo.phoneNumber}`,
        `Delivery Address: ${shippingInfo.location}`,
        `Customer Email: ${userEmail}`,
        "",
        "Products:",
        productsList,
        "",
        `Product Total: ৳${parsedTotalPrice}`,
        `VAT: ৳${vat}`,
        `Platform Fee: ৳${fee}`,
        `Delivery Charge: ৳${deliveryCharge}`,
        "------------------------------",
        `Grand Total: ৳${grandTotal}`,
      ].join("\n");
  
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const phone = whatsappInternationalNumber.replace(/[^\d]/g, "");
  
      // ✅ Detect if user is on a mobile device
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  
      // ✅ Correct URL based on platform
      const whatsappUrl = isMobile
        ? `whatsapp://send?phone=${phone}&text=${encodedMessage}`
        : `https://web.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`;
  
      // ✅ Open WhatsApp with the message prefilled
      window.open(whatsappUrl, "_blank");
  
      // ✅ Clear cart after order
      await clearCartItems();
      await clearCart();
      await saveCart([]);
      localStorage.removeItem("cartDetails");
      handleClose();
    } catch (error) {
      console.error("Error preparing WhatsApp order:", error);
      alert("We could not prepare the WhatsApp order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  };
  

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 px-4">
      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          onClick={handleClose}
          aria-label="Close maintenance order modal"
        >
          <FaTimes className="h-5 w-5" />
        </button>

        <div className="rounded-t-2xl bg-yellow-100 border-b border-yellow-300 px-6 py-4">
          <h2 className="text-lg font-semibold text-red-500">
            The website is under maintenance. Please place the order through our WhatsApp number.
          </h2>
          <p className="mt-1 text-sm text-yellow-700">
            WhatsApp: <span className="font-semibold">{whatsappDisplayNumber}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-lg border border-gray-200 shadow-sm">
              <div className="rounded-t-lg bg-primary px-5 py-3 text-white">
                <h3 className="text-lg font-semibold">Shipping Information</h3>
              </div>
              <div className="space-y-4 p-5">
                <div className="text-left">
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={shippingInfo.name}
                    onChange={(e) =>
                      setShippingInfo((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="text-left">
                  <label
                    htmlFor="modal-phone"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={shippingInfo.phoneNumber}
                    onChange={(e) =>
                      setShippingInfo((prev) => ({
                        ...prev,
                        phoneNumber: e.target.value,
                      }))
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="text-left">
                  <label
                    htmlFor="modal-address"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Delivery Address
                  </label>
                  <textarea
                    id="modal-address"
                    rows={3}
                    value={shippingInfo.location}
                    onChange={(e) =>
                      setShippingInfo((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your complete delivery address"
                    required
                  />
                </div>

                <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
                  <div className="flex items-start gap-3">
                    <input
                      id="modal-terms"
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label
                      htmlFor="modal-terms"
                      className="text-sm text-gray-700"
                    >
                      I agree to the{" "}
                      <a
                        href="/pages/Terms"
                        className="text-primary hover:underline"
                      >
                        Terms and Conditions
                      </a>
                      .
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Coupon functionality temporarily disabled while WhatsApp ordering is active */}
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-gray-200 shadow-sm">
              <div className="rounded-t-lg bg-primary px-5 py-3 text-white">
                <h3 className="text-lg font-semibold">Order Summary</h3>
              </div>
              <div className="space-y-4 p-5">
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.cartId}
                      className="flex items-center gap-3 rounded-md border border-gray-100 bg-gray-50 p-3"
                    >
                      <Image
                        src={item.images?.[0] || "/placeholder-image.jpg"}
                        alt={item.name}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          Qty: {item.quantity} × ৳{item.price}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-primary">
                        ৳{(item.price * item.quantity).toFixed(0)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 rounded-md border border-dashed border-gray-300 p-4 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Product Total</span>
                    <span>৳{parsedTotalPrice.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT(5%):</span>
                    <span>৳{vat.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform Fee</span>
                    <span>৳{fee.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charge</span>
                    <span>৳{deliveryCharge.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-semibold text-gray-900">
                    <span>Grand Total</span>
                    <span>৳{grandTotal.toFixed(0)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
              <p className="mb-3 text-sm text-gray-600">
                When you click &quot;Place Order via WhatsApp&quot;, we will
                open WhatsApp with your order details pre-filled. Please review
                and send the message to complete the order.
              </p>
              <button
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
                className="w-full rounded-lg bg-primary py-3 text-white font-semibold transition-all duration-200 hover:bg-green-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPlacingOrder ? "Preparing Order..." : "Place Order via WhatsApp"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutWhatsAppModal;

