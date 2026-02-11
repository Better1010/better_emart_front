"use client";

import { FadeLoader } from "react-spinners";

export default function Spinner({
  color = "#16a34a", // Tailwind green-600
  size = 20,         // bar size
  margin = 3,        // spacing between bars
  className = "",
}) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <FadeLoader color={color} height={size} width={4} margin={margin} />
    </div>
  );
}
