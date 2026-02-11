import React, { Suspense } from "react";
import FreshDealsContent from "./FreshDealsContent";
import Navbar from "../Navbar/Navbar";
import Footer from "../Shared/Footer/Footer";
import { PulseLoader } from "react-spinners"; // ✅ import

const FreshDeals = () => {
  return (
    <>
      <div className="container mx-auto pt-2 sm:pt-3 md:pt-4">
        <Suspense
          fallback={
            <div className="flex justify-center items-center py-20">
              <PulseLoader color="#16a34a" size={15} />
            </div>
          }
        >
          <FreshDealsContent />
        </Suspense>
      </div>
    </>
  );
};

export default FreshDeals;
