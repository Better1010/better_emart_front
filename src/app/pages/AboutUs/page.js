import React from "react";

const AboutUs = () => {
  return (
    <div className="bg-gray-100 py-16 px-6 flex justify-center" style={{ marginTop: "120px" }}>
      <div className="max-w-screen-lg w-full bg-white shadow-xl rounded-lg p-8">
        <h2 className="text-4xl font-bold text-center text-gray-900">About Better</h2>
        <p className="mt-3 text-center text-lg text-gray-600">
          Providing the best grocery items for your daily needs.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Our Story Section */}
          <div className="p-6 bg-gray-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-gray-900">Our Story</h3>
            <p className="mt-4 text-gray-600">
              Better was founded with the mission to deliver high-quality munchies 
              to your doorstep. Our team is dedicated to sourcing the finest products and 
              providing exceptional service.
            </p>
          </div>

          {/* Our Values Section */}
          <div className="p-6 bg-gray-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-gray-900">Our Values</h3>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>✅ <strong>Quality:</strong> We ensure the best quality products.</li>
              <li>✅ <strong>Freshness:</strong> Our items are always fresh.</li>
              <li>✅ <strong>Convenience:</strong> Easy and smooth shopping experience.</li>
            </ul>
          </div>
        </div>

        {/* Contact Us Section */}
        <div className="mt-10 text-center">
          <h3 className="text-2xl font-semibold text-gray-900">Contact Us</h3>
          <p className="mt-3 text-gray-600">
            Reach out to us at{" "}
            <a href="mailto:emartbetter@gmail.com" className="text-blue-600 font-medium hover:underline">
              emartbetter@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
