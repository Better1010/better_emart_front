/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co", // ✅ Correct domain
      },
      {
        protocol: "https",
        hostname: "i.ibb.co.com", // ✅ Allowing the invalid domain as per your request (but this won't work properly)
      },
      {
        protocol: "https",
        hostname: "sandbox.sslcommerz.com",
      },
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "www.facebook.com", // ✅ Allow Facebook domain
      },
      // Cloudflare R2 domain
      {
        protocol: "https",
        hostname: "pub-7a861ae2956444e3bf7fdc43e17f6cc3.r2.dev",
      },
      // New Cloudflare R2 domain
      {
        protocol: "https",
        hostname: "pub-40025baebb284fd3b1181a1c36e650eb.r2.dev",
      },
      // Icons8 for status icons
      {
        protocol: "https",
        hostname: "img.icons8.com",
      },
    ],
  },
};

export default nextConfig;
