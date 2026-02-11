"use client";
import React, { useEffect, useState, useCallback } from "react";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import {
  FaBoxOpen,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaMoneyBillWave,
  FaCube,
  FaTruck,
  FaPercentage,
  FaCheck,
  FaCalendarAlt,
} from "react-icons/fa";
import Spinner from "./../../../components/Spinner";

const norm = (s) => (s ?? "").toString().trim().toLowerCase();

const Tracking = () => {
  const { user, isLoaded } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch user from users_clerk_auth via email
  const fetchUserDetailsByEmail = useCallback(async (email) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/email/${email}`);
      if (!res.ok) throw new Error("Failed to fetch user details");

      const userData = await res.json();
      console.log("Fetched user:", userData);

      // Ensure trackrecord is an array and filter out invalid/null entries
      const ids = Array.isArray(userData?.trackrecord)
        ? userData.trackrecord.filter(
            (id) => typeof id === "string" && id.startsWith("odr")
          )
        : [];

      if (ids.length === 0) {
        console.log("No order IDs found in trackrecord.");
        setOrders([]);
        setLoading(false);
        return;
      }

      await fetchOrders(ids);
    } catch (error) {
      console.error("Error fetching user details:", error);
      setOrders([]);
      setLoading(false);
    }
  }, []);

  // ✅ Fetch all orders from order IDs
  const fetchOrders = async (orderIds) => {
    try {
      const results = await Promise.all(
        orderIds.map(async (orderId) => {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/orders/${orderId}`);
          if (!res.ok) {
            console.error(`Order not found: ${orderId}`);
            return null;
          }
          const data = await res.json();
          return data;
        })
      );

      const validOrders = results.filter(Boolean);
      setOrders(validOrders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ On mount, fetch based on logged-in user email
  useEffect(() => {
    if (isLoaded) {
      const email = user?.primaryEmailAddress?.emailAddress;
      if (email) fetchUserDetailsByEmail(email);
      else {
        setOrders([]);
        setLoading(false);
      }
    }
  }, [isLoaded, user, fetchUserDetailsByEmail]);

  // ---------- STATUS UI ----------
  const getStepIndex = (status) => {
    switch (status) {
      case "Pending":
        return 0;
      case "On the way":
        return 1;
      case "Delivered":
        return 2;
      case "Returned":
        return 3;
      default:
        return 0;
    }
  };

  /* ---------- helpers shared by both variants ---------- */
  const baseSteps4 = [
    {
      key: "Pending",
      label: "Pending",
      icon: "https://img.icons8.com/color/48/time-machine--v1.png",
      size: 32,
      offsetX: 0,
      labelOffsetX: +2,
    },
    {
      key: "On the way",
      label: "On the way",
      icon: "https://img.icons8.com/papercut/60/in-transit.png",
      size: 40,
      offsetX: -4,
      labelOffsetX: +10,
    },
    {
      key: "Delivered",
      label: "Delivered",
      icon: "https://img.icons8.com/external-xnimrodx-lineal-color-xnimrodx/64/external-correct-distribution-xnimrodx-lineal-color-xnimrodx.png",
      size: 38,
      offsetX: -4,
      labelOffsetX: 0,
    },
    {
      key: "Returned",
      label: "Returned",
      icon: "https://img.icons8.com/external-obivous-color-kerismaker/48/external-box-logistics-and-delivery-color-obivous-color-kerismaker-12.png",
      size: 36,
      offsetX: 0,
      labelOffsetX: 0,
    },
  ];

  // tuned offsets for the 3-step layout so icons/labels stay centered
  const baseSteps3 = [
    {
      key: "Pending",
      label: "Pending",
      icon: "https://img.icons8.com/color/48/time-machine--v1.png",
      size: 32,
      offsetX: 0,
      labelOffsetX: 0,
    },
    {
      key: "On the way",
      label: "On the way",
      icon: "https://img.icons8.com/papercut/60/in-transit.png",
      size: 40,
      offsetX: -2,
      labelOffsetX: 6,
    },
    {
      key: "Delivered",
      label: "Delivered",
      icon: "https://img.icons8.com/external-xnimrodx-lineal-color-xnimrodx/64/external-correct-distribution-xnimrodx-lineal-color-xnimrodx.png",
      size: 38,
      offsetX: 0,
      labelOffsetX: 0,
    },
  ];
  const norm = (s) => (s ?? "").toString().trim().toLowerCase();

  /* ---------- Mobile vertical progress with dotted rail ---------- */
  const StatusPillsMobile = ({ status, includeReturned }) => {
    const steps = includeReturned ? baseSteps4 : baseSteps3;

    // match current status (case-insensitive)
    const idx = steps.findIndex((s) => norm(s.key) === norm(status));
    const currentStep = idx >= 0 ? idx : includeReturned ? steps.length - 1 : 0;

    // fill ratio 0..1
    const ratio = steps.length > 1 ? currentStep / (steps.length - 1) : 0;

    // layout constants
    const CHECK_COL_W = 28; // width of the FaCheck column
    const CHECK_CENTER = CHECK_COL_W / 2; // x of the rail
    const RAIL_W = 4; // thinner for dotted
    const TOP_PAD = 22; // space above first node
    const BOTTOM_PAD = 22; // space below last node

    return (
      <div className="relative sm:hidden">
        {/* Background dotted rail (round dots) */}
        <div
          className="pointer-events-none absolute -z-0"
          style={{
            left: `${CHECK_CENTER}px`,
            top: `${TOP_PAD}px`,
            bottom: `${BOTTOM_PAD}px`,
            width: `${RAIL_W}px`,
            transform: "translateX(-50%)",
            backgroundImage: `repeating-radial-gradient(circle, #d1d5db 0 2px, transparent 2px 12px)`, // gray-300 round dots
            backgroundSize: "6px 12px", // spacing of dots
            backgroundRepeat: "repeat-y",
            backgroundPosition: "center top",
          }}
        />

        {/* Filled dotted rail (round dots) */}
        <div
          className="pointer-events-none absolute z-10 transition-all duration-500"
          style={{
            left: `${CHECK_CENTER}px`,
            top: `${TOP_PAD}px`,
            height: `calc((100% - ${TOP_PAD + BOTTOM_PAD}px) * ${ratio})`,
            width: `${RAIL_W}px`,
            transform: "translateX(-50%)",
            backgroundImage: `repeating-radial-gradient(circle, #22c55e 0 2px, transparent 2px 12px)`, // green-500 round dots
            backgroundSize: "6px 12px",
            backgroundRepeat: "repeat-y",
            backgroundPosition: "center top",
          }}
        />

        {/* Rows: [FaCheck] [Icon] [Label] */}
        <div className="flex flex-col">
          {steps.map((s, i) => {
            const active = i <= currentStep;
            const mIconOffsetX = s.mIconOffsetX ?? 0;
            const mLabelOffsetX = s.mLabelOffsetX ?? 0;

            return (
              <div
                key={s.key}
                className="relative z-20 grid grid-cols-[28px,44px,1fr] items-center gap-3 py-3"
              >
                {/* Node (FaCheck) */}
                <div className="relative flex justify-center">
                  <div
                    className={
                      "h-6 w-6 rounded-full border-2 bg-white grid place-items-center " +
                      (active ? "border-primary" : "border-gray-300")
                    }
                  >
                    <FaCheck
                      className={
                        active
                          ? "text-primary text-xs"
                          : "text-gray-300 text-xs"
                      }
                    />
                  </div>
                </div>

                {/* Status icon */}
                <div className="flex justify-center">
                  <Image
                    src={s.icon}
                    alt={s.label}
                    width={s.size}
                    height={s.size}
                    className={`select-none ${
                      active ? "opacity-100" : "opacity-40"
                    }`}
                    style={{ transform: `translateX(${mIconOffsetX}px)` }}
                  />
                </div>

                {/* Label */}
                <div>
                  <span
                    className={`text-sm font-medium ${
                      active ? "text-gray-800" : "text-gray-400"
                    }`}
                    style={{
                      display: "inline-block",
                      transform: `translateX(${mLabelOffsetX}px)`,
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  /* ---------- Desktop bar (3 or 4 steps) with dotted rails ---------- */
  const StatusProgressDesktop = ({ status, includeReturned }) => {
    const steps = includeReturned ? baseSteps4 : baseSteps3;

    const idx = steps.findIndex((s) => norm(s.key) === norm(status));
    // Fallback: last step in 4-step mode (so Returned shows), first step in 3-step mode
    const currentStep = idx >= 0 ? idx : includeReturned ? steps.length - 1 : 0;

    const progressPct = (currentStep / (steps.length - 1)) * 100;
    const posPct = (i) => (i / (steps.length - 1)) * 100;

    return (
      <div className="hidden sm:block">
        <div className="relative px-12 pt-12 pb-12 overflow-visible">
          {/* Track container (no solid bg) */}
          <div className="relative h-[6px]">
            {/* DOTTED background rail */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `repeating-radial-gradient(circle, #e5e7eb 0 2px, transparent 2px 12px)`, // gray-200 dots
                backgroundSize: "12px 6px",
                backgroundRepeat: "repeat-x",
                backgroundPosition: "center",
              }}
            />

            {/* Round dotted filled rail */}
            <div
              className="absolute left-0 top-0 h-full pointer-events-none transition-all duration-500"
              style={{
                width: `${progressPct}%`,
                backgroundImage: `repeating-radial-gradient(circle, #22c55e 0 2px, transparent 2px 12px)`, // green-500 dots
                backgroundSize: "12px 6px",
                backgroundRepeat: "repeat-x",
                backgroundPosition: "center",
              }}
            />

            {/* Nodes */}
            {steps.map((s, i) => (
              <div
                key={s.key}
                className="absolute top-1/2 -translate-y-1/2 z-10"
                style={{ left: `${posPct(i)}%` }}
              >
                <div className="relative -translate-x-1/2">
                  <div
                    className={
                      "h-6 w-6 rounded-full border-2 bg-white grid place-items-center " +
                      (i <= currentStep ? "border-primary" : "border-gray-300")
                    }
                  >
                    <FaCheck
                      className={
                        i <= currentStep
                          ? "text-primary text-xs"
                          : "text-gray-300 text-xs"
                      }
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Icons (above nodes, with your per-step offsets) */}
            {steps.map((s, i) => (
              <Image
                key={s.key + "-icon"}
                src={s.icon}
                alt={s.label}
                width={s.size}
                height={s.size}
                className={
                  "absolute z-20 pointer-events-none select-none " +
                  (i <= currentStep ? "opacity-100" : "opacity-40")
                }
                style={{
                  left: `calc(${posPct(i)}% + ${s.offsetX || 0}px)`,
                  top: "-52px",
                  transform: "translateX(-50%)",
                }}
              />
            ))}

            {/* Labels (below nodes, with your per-step label offsets) */}
            {steps.map((s, i) => (
              <span
                key={s.key + "-label"}
                className={
                  "absolute z-20 text-xs sm:text-sm font-medium " +
                  (i <= currentStep ? "text-gray-600" : "text-gray-400")
                }
                style={{
                  left: `calc(${posPct(i)}% + ${s.labelOffsetX || 0}px)`,
                  top: "22px",
                  transform: "translateX(-50%)",
                  whiteSpace: "nowrap",
                }}
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  };

  /* ---------- Wrapper decides 3 vs 4 steps ---------- */
  const OrderStatus = ({ status, returned }) => {
    // show 4 steps only if:
    // - returned boolean is true, OR
    // - status text looks like "returned" / contains "return"
    const n = norm(status);
    const includeReturned =
      returned === true || n === "returned" || n.includes("return");

    return (
      <div className="mt-3">
        {/* Title row, slightly left */}
        <div className="mb-8">
          <p className="font-medium ml-2 sm:ml-4">Order Status:</p>
        </div>

        {/* Progress UI */}
        <div>
          <StatusPillsMobile
            status={status}
            includeReturned={includeReturned}
          />
          <StatusProgressDesktop
            status={status}
            includeReturned={includeReturned}
          />
        </div>
      </div>
    );
  };

  // ---------- RENDER ----------
  return (
    <div className="flex flex-col min-h-svh bg-gray-50">
      <main className="flex-grow flex justify-center items-start md:items-center px-3 sm:px-4 py-4 pt-[10rem]">
        <div className="w-full max-w-4xl border border-gray-200 shadow-lg bg-white rounded-xl p-4 sm:p-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-primary">
            📦 Order Tracking
          </h1>

          {loading ? (
            <div className="flex justify-center py-10">
              <Spinner /> {/* ✅ use Spinner while loading */}
            </div>
          ) : !user ? (
            <h3 className="text-md font-semibold text-red-500 text-center">
              You are not logged in.
            </h3>
          ) : orders.length === 0 ? (
            <p className="text-gray-600 text-center">No orders found.</p>
          ) : (
            <div className="space-y-5">
              {orders
                .slice()
                .reverse()
                .map((order, index) => (
                  <div
                    key={index}
                    className="border p-4 sm:p-5 rounded-lg shadow-sm bg-gray-50 hover:shadow-md transition"
                  >
                    {/* Order ID */}
                    <p className="flex flex-wrap items-center text-base sm:text-lg font-semibold text-gray-800 mb-2">
                      <FaBoxOpen className="mr-2 text-primary text-lg sm:text-xl" />
                      Order ID:&nbsp;{order?.order_id ?? "-"}
                    </p>

                    {/* Info Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-gray-700">
                      <p className="flex items-center">
                        <FaMoneyBillWave className="mr-2 text-primary text-lg sm:text-xl" />
                        Total Cost of All Products: ৳{order?.total_price ?? 0}
                      </p>
                      <p className="flex items-center">
                        <FaCube className="mr-2 text-indigo-500 text-lg sm:text-xl" />
                        Total Product: {order?.product_total ?? 0}
                      </p>
                      <p className="flex items-center">
                        <FaTruck className="mr-2 text-orange-500 text-lg sm:text-xl" />
                        Delivery Charge: {order?.deliveryCharge ?? 0}
                      </p>
                      <p className="flex items-center">
                        <FaPercentage className="mr-2 text-purple-500 text-lg sm:text-xl" />
                        Discount: {order?.discount ?? 0}
                      </p>
                      <p className="flex items-center">
                        <FaPercentage className="mr-2 text-green-700 text-lg sm:text-xl" />
                        VAT: {order?.vat ?? 0}
                      </p>
                      <p className="flex items-center">
                        <FaMoneyBillWave className="mr-2 text-yellow-600 text-lg sm:text-xl" />
                        Platform Fee: {order?.platformFee ?? 0}
                      </p>
                      <p className="flex items-center">
                        <FaCalendarAlt className="mr-2 text-pink-600 text-lg sm:text-xl" />
                        Order Placed on:&nbsp;
                        {order?.timestamp
                          ? new Date(order.timestamp).toLocaleString(
                              undefined,
                              {
                                dateStyle: "medium",
                                timeStyle: "short",
                              }
                            )
                          : "-"}
                      </p>
                      <p className="flex items-center break-words hyphens-auto">
                        <FaMapMarkerAlt className="mr-2 text-red-500 text-lg sm:text-xl shrink-0" />
                        <span className="break-words">
                          {order?.address ?? "-"}
                        </span>
                      </p>
                      <p className="flex items-center">
                        <FaPhoneAlt className="mr-2 text-blue-500 text-lg sm:text-xl" />
                        {order?.phone_no ?? "-"}
                      </p>
                    </div>

                    {/* Status between thick dividers, edges stretched */}
                    <div className="mt-4 -mx-4 sm:-mx-5 border-t-2 border-b-2 border-gray-200 pt-4 pb-4">
                      <OrderStatus status={order?.status} />
                    </div>

                    {/* Products */}
                    <div className="mt-4">
                      <p className="font-medium mb-2">Products:</p>
                      <ul className="text-gray-700 text-sm sm:text-base space-y-1">
                        {Array.isArray(order?.products) &&
                        order.products.length > 0 ? (
                          order.products.map((product, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <FaCube className="mt-0.5 text-indigo-500 text-lg sm:text-xl shrink-0" />
                              <span className="break-words hyphens-auto">
                                {product?.product_name ?? "—"} — ৳
                                {product?.price ?? 0} × {product?.quantity ?? 0}
                              </span>
                            </li>
                          ))
                        ) : (
                          <li className="text-gray-500">No products.</li>
                        )}
                      </ul>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Tracking;
