"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";
import withAuth from "./withAuth";
import { db, auth } from "../pages/login/firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { clearCart } from "../pages/Shared/Cart/cartService";
import { FaShippingFast } from "react-icons/fa";
import { useUser } from "@clerk/nextjs";

const Checkout = ({ user: _legacyUserProp }) => {
  const { user, isLoaded } = useUser(); // ✅ use Clerk for the actual logged-in email

  const [cartDetails, setCartDetails] = useState({ items: [], total: 0 });
  const [shippingInfo, setShippingInfo] = useState({
    name: "",
    location: "",
    phoneNumber: "",
    zone: "",
  });
  const [orderId, setOrderId] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [isCouponValid, setIsCouponValid] = useState(false);
  const [isCouponChecked, setIsCouponChecked] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [zones, setZones] = useState([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [discount, setDiscount] = useState(0);

  const router = useRouter();
  const vatRate = 0.05;
  const platformFee = 10;

  // Telegram Bot
  const token = "7633918855:AAEKZLcG4YK97WlGhQkZw8UtV3ryB0v3bXg";
  const chatId = "7596714545";

  // -------- Init ----------
  useEffect(() => {
    // ✅ Clerk email
    if (isLoaded && user) {
      const email = user.primaryEmailAddress?.emailAddress || "";
      setUserEmail(email);
    }
  }, [isLoaded, user]);

  useEffect(() => {
    setOrderId(generateOrderID());
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("cartDetails");
    if (saved) setCartDetails(JSON.parse(saved));
  }, []);

  useEffect(() => {
    fetchZones();
    // Prefill shipping info from Firebase if available (optional)
    prefillFromFirestore();
  }, []);

  // -------- Helpers ----------
  const generateOrderID = () => {
    const uuid = uuidv4().replace(/-/g, "").substring(0, 8);
    return `odr${uuid}`;
  };

  const fetchZones = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/zone`);
      if (res.ok) {
        const data = await res.json();
        setZones(data[0]?.zones || []);
      } else {
        console.error("Failed to fetch zones");
      }
    } catch (error) {
      console.error("Error fetching zones:", error);
    }
  };

  const prefillFromFirestore = async () => {
    try {
      const fbUser = auth.currentUser;
      if (!fbUser) return; // ok if using only Clerk
      const userDocRef = doc(db, "users", fbUser.uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        const u = snap.data();
        setShippingInfo({
          name: u.name || "",
          location: u.address || "",
          phoneNumber: u.phone || "",
          zone: u.zone || "",
        });
      }
    } catch (err) {
      console.error("Error pre-filling from Firestore:", err);
    }
  };

  const fetchCoupons = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/coupons`);
      if (res.ok) return await res.json();
      return [];
    } catch {
      return [];
    }
  };

  const recordCouponUsage = async (email, couponCode) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/usedcoupons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, couponCode }),
      });
      if (!res.ok) console.error("Failed to record coupon usage");
    } catch (err) {
      console.error("Error recording coupon usage:", err);
    }
  };

  const validateCoupon = async () => {
    const coupons = await fetchCoupons();
    const validCoupon = coupons.find((c) => c.code === couponCode);
    setIsCouponChecked(true);
    if (validCoupon) {
      setIsCouponValid(true);
      setDiscount(validCoupon.amount);
    } else {
      setIsCouponValid(false);
      setDiscount(0);
    }
  };

  const fetchUserIdByEmail = async (email) => {
    if (!email) return null;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/email/${email}`);
      if (!res.ok) return null;
      const u = await res.json();
      return u?._id || null;
    } catch (err) {
      console.error("Error fetching user ID:", err);
      return null;
    }
  };

  const createOrder = async () => {
    const selectedZone = zones.find((z) => z.name === shippingInfo.zone);

    // Basket rules
    const basketIds = [
      "68a68461eb51e6fb9fb8ba69",
      "68a684a6eb51e6fb9fb8ba6a",
      "68a684e5f560cef760cb3eff",
    ];
    const hasBasket = cartDetails.items.some((i) => basketIds.includes(i._id));

    const vat = hasBasket ? 0 : parseInt(cartDetails.total) * vatRate;
    const fee = hasBasket ? 0 : platformFee;
    const delivery =
      parseInt(cartDetails.total) > 2499
        ? 0
        : selectedZone
        ? parseInt(selectedZone.delivery_charge)
        : 0;

    const totalBeforeDiscount =
      parseInt(cartDetails.total) + vat + fee + delivery;
    const totalPrice = totalBeforeDiscount - parseInt(discount || 0);

    const order = {
      order_id: orderId,
      deliveryCharge: delivery,
      name: shippingInfo.name,
      address: shippingInfo.location,
      discount,
      zone: shippingInfo.zone,
      phone_no: shippingInfo.phoneNumber,
      products: cartDetails.items.map((item) => ({
        product_id: item._id,
        product_name: item.name,
        price: item.price,
        costPerUnit: item.costPerUnit, // keep if present
        quantity: item.quantity,
      })),
      product_total: Math.round(cartDetails.total),
      total_price: Math.round(totalPrice),
      status: "Pending",
      timestamp: new Date().toISOString(),
      timeSlot: "", // you can wire this up later
      vat: Math.round(vat),
      platformFee: fee,
    };

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/addorders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    if (!res.ok) throw new Error("Failed to create order");
  };

  const updateTrackRecord = async (orderId) => {
    try {
      const id = await fetchUserIdByEmail(userEmail); // ✅ Clerk email
      if (!id) {
        console.warn("User not found in users_clerk_auth");
        return;
      }
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      if (!res.ok) console.error("❌ Failed to update track record");
      else console.log("✅ Track record updated");
    } catch (err) {
      console.error("Error updating trackrecord:", err);
    }
  };

  const sendMessage = async (message) => {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const formData = new FormData();
    formData.append("chat_id", chatId);
    formData.append("text", message);
    try {
      const res = await fetch(url, { method: "POST", body: formData });
      if (!res.ok) console.error("Telegram message failed");
    } catch (err) {
      console.error("Error sending Telegram message:", err);
    }
  };

  // -------- Main Flow ----------
  const placeOrder = async () => {
    if (isPlacingOrder) return;
    setIsPlacingOrder(true);

    // ✅ Block if Clerk email not available
    if (!userEmail) {
      alert("Couldn't read your login email. Please log out and log in again.");
      setIsPlacingOrder(false);
      return;
    }

    if (!agreedToTerms) {
      alert(
        "Please agree to the terms and conditions before placing the order."
      );
      setIsPlacingOrder(false);
      return;
    }

    const required = !!(
      shippingInfo.name &&
      shippingInfo.location &&
      shippingInfo.zone &&
      shippingInfo.phoneNumber
    );
    if (!required) {
      alert("Please fill out all required fields before placing the order.");
      setIsPlacingOrder(false);
      return;
    }

    try {
      // Ensure user exists in users_clerk_auth
      const userId = await fetchUserIdByEmail(userEmail);
      if (!userId) {
        alert(
          "User not found in users_clerk_auth. Please log out and log in again."
        );
        setIsPlacingOrder(false);
        return;
      }

      // Create order then update trackrecord
      await createOrder();
      await updateTrackRecord(orderId);

      // Telegram summary
      const selectedZone = zones.find((z) => z.name === shippingInfo.zone);
      const deliveryCharge =
        parseInt(cartDetails.total) > 2499
          ? 0
          : selectedZone
          ? parseInt(selectedZone.delivery_charge)
          : 0;

      const basketIds = [
        "68a68461eb51e6fb9fb8ba69",
        "68a684a6eb51e6fb9fb8ba6a",
        "68a684e5f560cef760cb3eff",
      ];
      const hasBasket = cartDetails.items.some((i) =>
        basketIds.includes(i._id)
      );
      const vat = hasBasket
        ? 0
        : Math.round(parseInt(cartDetails.total) * vatRate);
      const fee = hasBasket ? 0 : platformFee;
      const total = Math.round(
        parseInt(cartDetails.total) +
          vat +
          fee +
          deliveryCharge -
          parseInt(discount || 0)
      );

      const message = `
New order placed!
Order ID: ${orderId}
Customer Name: ${shippingInfo.name}
Address: ${shippingInfo.location}
Phone: ${shippingInfo.phoneNumber}
Zone: ${shippingInfo.zone}
Products:
${cartDetails.items
  .map((item) => `- ${item.name} (Qty: ${item.quantity}) - ৳${item.price}`)
  .join("\n")}
Product Total: ৳${Math.round(cartDetails.total)}
VAT (5%): ৳${vat}
Platform Fee: ৳${fee}
Delivery: ৳${deliveryCharge}
Discount: ৳${discount}
------------------------------
Grand Total: ৳${total}
Time: ${new Date().toISOString()}
      `;
      await sendMessage(message);

      if (isCouponValid) {
        await recordCouponUsage(userEmail, couponCode);
      }

      clearCart();
      localStorage.removeItem("cartDetails");
      setCartDetails({ items: [], total: 0 });
      router.push("/pages/completion");
    } catch (err) {
      console.error("Error placing order:", err);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const handleCouponChange = (e) => {
    setCouponCode(e.target.value);
    setIsCouponChecked(false);
    setIsCouponValid(false);
  };

  // -------- UI ----------
  return (
      <div
        className="min-h-screen bg-gray-50 py-4 pt-8 sm:pt-4 md:pt-2 lg:pt-2 mt-[100px] sm:mt-[88px] md:mt-[72px] lg:mt-10 xl:mt-8"
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your order</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Shipping */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md border border-gray-200">
              <div className="bg-primary text-white px-6 py-4 rounded-t-lg">
                <h3 className="text-xl font-semibold">Shipping Information</h3>
              </div>
              <div className="p-6">
                <form className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter your full name"
                      value={shippingInfo.name}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          name: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter your phone number"
                      value={shippingInfo.phoneNumber}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          phoneNumber: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Delivery Address
                    </label>
                    <textarea
                      id="location"
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      placeholder="Enter your complete delivery address"
                      value={shippingInfo.location}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          location: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="zone"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Delivery Area
                    </label>
                    <select
                      id="zone"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      value={shippingInfo.zone}
                      onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          zone: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select your delivery area</option>
                      {zones.map((zone, idx) => (
                        <option key={idx} value={zone.name}>
                          {zone.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Terms */}
                  <div className="bg-gray-50 p-4 rounded-md border">
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="terms"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="w-4 h-4 mt-1 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                      <label htmlFor="terms" className="text-sm text-gray-700">
                        I agree to the{" "}
                        <a
                          href="/pages/Terms"
                          className="text-primary hover:underline"
                        >
                          Terms and Conditions
                        </a>
                      </label>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Coupon */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200">
              <div className="bg-yellow-500 text-white px-6 py-4 rounded-t-lg">
                <h3 className="text-xl font-semibold">Coupon Code</h3>
              </div>
              <div className="p-6">
                <div className="flex gap-3">
                  <input
                    type="text"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-0"
                    placeholder="Enter your coupon code"
                    value={couponCode}
                    onChange={handleCouponChange}
                  />
                  <button
                    onClick={validateCoupon}
                    className="px-4 sm:px-6 py-2 bg-primary text-white rounded-md hover:bg-green-700 transition-colors flex-shrink-0 whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
                {isCouponChecked && (
                  <div className="mt-3">
                    {isCouponValid ? (
                      <p className="text-green-700 text-sm font-medium">
                        ✓ Coupon applied successfully!
                      </p>
                    ) : (
                      <p className="text-red-500 text-sm font-medium">
                        ✗ Invalid coupon code
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="space-y-6">
            {/* Items */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200">
              <div className="bg-primary text-white px-6 py-4 rounded-t-lg">
                <h3 className="text-xl font-semibold">Order Summary</h3>
              </div>
              <div className="p-6">
                <div
                  className="max-h-96 overflow-y-auto space-y-4"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: "#d1d5db #f3f4f6",
                  }}
                >
                  <style jsx>{`
                    div::-webkit-scrollbar {
                      width: 8px;
                    }
                    div::-webkit-scrollbar-track {
                      background: #f3f4f6;
                      border-radius: 4px;
                    }
                    div::-webkit-scrollbar-thumb {
                      background: #d1d5db;
                      border-radius: 4px;
                    }
                    div::-webkit-scrollbar-thumb:hover {
                      background: #9ca3af;
                    }
                  `}</style>
                  {cartDetails.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="w-16 h-16 relative flex-shrink-0">
                        {item.images && item.images.length > 0 ? (
                          <Image
                            src={item.images[0]}
                            alt={item.name}
                            fill
                            className="rounded-md object-cover"
                          />
                        ) : (
                          <div className="bg-gray-300 w-full h-full flex items-center justify-center text-white text-xs rounded-md">
                            No Image
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 text-sm leading-tight mb-1">
                          {item.name}
                        </h4>
                        <div className="flex justify-between items-center">
                          <span className="text-primary font-semibold">
                            ৳{item.price}
                          </span>
                          <span className="text-gray-500 text-sm bg-gray-200 px-2 py-1 rounded-full">
                            Qty: {item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200">
              <div className="p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold">
                      ৳{parseInt(cartDetails.total)}
                    </span>
                  </div>

                  {(() => {
                    const basketIds = [
                      "68a68461eb51e6fb9fb8ba69",
                      "68a684a6eb51e6fb9fb8ba6a",
                      "68a684e5f560cef760cb3eff",
                    ];
                    const hasBasket = cartDetails.items.some((i) =>
                      basketIds.includes(i._id)
                    );
                    if (hasBasket) {
                      return (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-green-700 font-medium text-sm text-center">
                            🎁 VAT and Platform Fee Removed!
                          </p>
                        </div>
                      );
                    }
                    return (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">VAT (5%):</span>
                          <span className="font-semibold">
                            ৳{Math.round(cartDetails.total * vatRate)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Platform Fee:</span>
                          <span className="font-semibold">৳{platformFee}</span>
                        </div>
                      </>
                    );
                  })()}

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Delivery:</span>
                    <span className="font-semibold">
                      {(() => {
                        if (parseInt(cartDetails.total) > 2499)
                          return (
                            <span className="text-green-700 font-semibold">FREE! 🚚</span>
                          );
                        const selectedZone = zones.find(
                          (z) => z.name === shippingInfo.zone
                        );
                        const deliveryCharge = selectedZone
                          ? parseInt(selectedZone.delivery_charge)
                          : 0;
                        return deliveryCharge === 0 ? (
                          <span className="text-gray-500">৳0</span>
                        ) : (
                          `৳${deliveryCharge}`
                        );
                      })()}
                    </span>
                  </div>

                  {isCouponValid && (
                    <div className="flex justify-between items-center bg-green-50 rounded-lg px-3 py-2 -mx-3">
                      <span className="text-green-700 font-medium">
                        Coupon Discount:
                      </span>
                      <span className="font-semibold text-green-700">
                        -৳{discount}
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      Total:
                    </span>
                    <span className="text-xl font-bold text-primary">
                      ৳
                      {(() => {
                        const basketIds = [
                          "68a68461eb51e6fb9fb8ba69",
                          "68a684a6eb51e6fb9fb8ba6a",
                          "68a684e5f560cef760cb3eff",
                        ];
                        const hasBasket = cartDetails.items.some((i) =>
                          basketIds.includes(i._id)
                        );
                        const vat = hasBasket
                          ? 0
                          : parseInt(cartDetails.total) * vatRate;
                        const fee = hasBasket ? 0 : 10;
                        let deliveryCharge = 0;
                        if (parseInt(cartDetails.total) <= 2499) {
                          const selectedZone = zones.find(
                            (z) => z.name === shippingInfo.zone
                          );
                          deliveryCharge = selectedZone
                            ? parseInt(selectedZone.delivery_charge)
                            : 0;
                        }
                        return Math.round(
                          parseInt(cartDetails.total) +
                            vat +
                            fee +
                            deliveryCharge -
                            parseInt(discount || 0)
                        );
                      })()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={placeOrder}
                  className="w-full bg-primary text-white font-bold py-3 rounded-lg focus:outline-none transition-all duration-200 hover:bg-green-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isPlacingOrder}
                >
                  {isPlacingOrder ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center">
                <FaShippingFast className="mr-3 text-blue-600 text-2xl" />
                <div>
                  <h4 className="font-semibold text-gray-900">Fast Delivery</h4>
                  <p className="text-gray-600 text-sm">
                    Your products will be delivered within 48 hours!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withAuth(Checkout);
