import React, { useState, useEffect } from "react";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Image from "next/image";
const img1 = "https://pub-40025baebb284fd3b1181a1c36e650eb.r2.dev/banner-3.png";
const img2 = "https://pub-40025baebb284fd3b1181a1c36e650eb.r2.dev/banner-2.png";
const img3 = "https://pub-40025baebb284fd3b1181a1c36e650eb.r2.dev/banner-1.png";
// import img2 from '../../../images/banner-2.png';
// import img3 from '../../../images/banner-3.png';
import { useRouter } from "next/navigation";
import { useCart } from "../Shared/Cart/CartProvider";
import { FaCartPlus } from "react-icons/fa";
import { FadeLoader } from "react-spinners";

const Sidebar = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [counter, setCounter] = useState(7 * 24 * 60 * 60); // 7 days in seconds
  const [loadingImages, setLoadingImages] = useState(true); // ✅ track images
  const { addToCart } = useCart();
  const router = useRouter();
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/deals-of-the-week`
        );
        setProducts(response.data);
      } catch (err) {
        setError(`Error fetching deals of the week products: ${err.message}`);
      }
    };

    fetchProducts();

    const interval = setInterval(() => {
      setCounter((prevCounter) => prevCounter - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // ✅ Handler for when an image loads
  const handleImageLoad = (index) => {
    if (index === products.length - 1) {
      // when the last image is loaded
      setLoadingImages(false);
    }
  };

  const getBangladeshTime = () => {
    const now = new Date();
    const bdOffset = 6 * 60; // UTC+6 for Bangladesh
    const utcOffset = now.getTimezoneOffset(); // Local timezone offset in minutes
    return new Date(now.getTime() + (bdOffset + utcOffset) * 60000);
  };

  useEffect(() => {
    const calculateCounter = () => {
      const now = getBangladeshTime();
      const dayOfWeek = now.getDay(); // Get current day (0 = Sunday, 6 = Saturday)

      // If it's Friday or any day before Thursday, set the end time to Thursday 11:59 PM
      let nextEndDate = new Date(now);
      nextEndDate.setDate(now.getDate() + ((4 - dayOfWeek + 7) % 7)); // 4 is Thursday
      nextEndDate.setHours(23, 59, 59, 999); // Set time to 11:59 PM

      // Calculate the time remaining
      const timeRemaining = nextEndDate - now;
      setCounter(Math.floor(timeRemaining / 1000)); // Set counter in seconds
    };

    calculateCounter();

    const interval = setInterval(() => {
      setCounter((prevCounter) => {
        if (prevCounter <= 0) {
          calculateCounter(); // Reset the counter if time is up
          return prevCounter;
        }
        return prevCounter - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Calculate days, hours, minutes, and seconds from counter
  const days = Math.floor(counter / (60 * 60 * 24));
  const hours = Math.floor((counter % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((counter % (60 * 60)) / 60);
  const seconds = Math.floor(counter % 60);

  const handleProductClick = (id, productName) => {
    // Ensure productName is defined and is a string
    if (typeof productName === "string") {
      // Extract the first word from the product name
      const firstWord = productName.split(" ")[0];
      // Pass both the product ID and the first word in the URL
      router.push(
        `/pages/freshdeals?product=${id}&name=${encodeURIComponent(firstWord)}`,
        undefined,
        { shallow: true }
      );
    } else {
      console.error("Product name is undefined or not a string:", productName);
    }
  };

  const handleBackClick = () => {
    router.push("/", undefined, { shallow: true });
  };

  const handleAddToCart = (product) => {
    // Pass a default quantity of 1
    addToCart(product, 1); // Implement addToCart logic as needed
  };

  return (
    <div className="w-full rounded-lg border shadow-lg bg-green-300 p-1 md:p-1.5 pb-1 min-[1000px]:pb-0.5 min-[1200px]:pb-1 xl:pb-1.5 relative z-0 h-full flex flex-col min-h-[300px] sm:min-h-[300px] md:min-h-[350px] lg:min-h-[400px] min-[1000px]:h-auto min-[1000px]:max-h-[420px] min-[1200px]:max-h-[450px] min-[1413px]:h-full min-[1413px]:max-h-none">
      {/* ✅ section is relative so the overlay positions correctly */}
      <div className="w-full h-full overflow-hidden relative flex flex-col">
        {/* Header Section */}
        <div
          className="flex flex-col md:flex-row justify-between items-center
                    bg-gradient-to-r from-yellow-400 to-yellow-500 p-1.5 md:p-2
                    rounded-t-lg text-black font-semibold shadow flex-shrink-0"
        >
          <span className="text-xl md:text-2xl">Deals of the Week!</span>
          <span className="countdown font-mono text-2xl md:text-3xl mt-3 md:mt-0">
            {days}:{hours < 10 ? `0${hours}` : hours}:
            {minutes < 10 ? `0${minutes}` : minutes}:
            {seconds < 10 ? `0${seconds}` : seconds}
          </span>
        </div>

        {/* ▶️ Carousel wrapper with reserved height so the loader is centered from first paint */}
        <div className="relative mt-1 flex-1 min-h-[250px] sm:min-h-[200px] md:min-h-[200px] lg:min-h-[390px] overflow-hidden">
          {/* 🔄 FadeLoader overlay (always centered within the reserved box) */}
          {loadingImages && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70">
              <FadeLoader color="#16a34a" />
            </div>
          )}

          {/* Fade in the carousel once images are ready to avoid flicker */}
          <div
            className={
              loadingImages
                ? "opacity-0 pointer-events-none"
                : "opacity-100 transition-opacity duration-300"
            }
          >
            <Carousel
              showStatus={false}
              showArrows={true}
              showThumbs={false}
              showIndicators={false}
              infiniteLoop
              autoPlay
              interval={5000}
              swipeable={false}
              centerMode
              centerSlidePercentage={50}
              renderArrowPrev={(onClickHandler, hasPrev) =>
                hasPrev && (
                  <button
                    type="button"
                    onClick={onClickHandler}
                    className="absolute top-1/2 left-0 -translate-y-1/2 z-10 p-2 bg-primary text-white rounded-full shadow-md hover:bg-gray-600 focus:outline-none"
                    aria-label="Previous"
                  >
                    ❮
                  </button>
                )
              }
              renderArrowNext={(onClickHandler, hasNext) =>
                hasNext && (
                  <button
                    type="button"
                    onClick={onClickHandler}
                    className="absolute top-1/2 right-0 -translate-y-1/2 z-10 p-2 bg-primary text-white rounded-full shadow-md hover:bg-gray-600 focus:outline-none"
                    aria-label="Next"
                  >
                    ❯
                  </button>
                )
              }
            >
              {products.map((product, index) => (
                <div
                  key={product._id}
                  className="relative h-full m-0 bg-white rounded-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer p-4 mx-1"
                  onClick={() => handleProductClick(product._id, product.name)}
                >
                  <div className="relative w-full bg-gray-100 rounded-lg overflow-hidden aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]">
                    {product.images?.length ? (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 90vw"
                        className="object-contain"
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAwAB/ji7+WgAAAABJRU5ErkJggg=="
                        onLoad={() => handleImageLoad(index)}
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                        <span className="text-gray-500">
                          No Image Available
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold p-1 rounded-br-lg shadow-md">
                    Save ৳ {product.storePrice - product.price}
                  </div>

                  <div className="p-4">
                    <p className="font-semibold text-gray-900 text-sm truncate mb-2">
                      {product.name}
                    </p>
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex flex-col md:flex-row items-center gap-2">
                        <h1 className="text-primary font-bold text-lg">
                          ৳ {product.price}
                        </h1>
                        <span className="text-gray-500 line-through text-sm">
                          ৳ {product.storePrice}
                        </span>
                      </div>
                      <button
                        className="bg-green-500 hover:bg-green-600 text-white font-semibold text-sm px-4 py-1 rounded-full transition-colors duration-200"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        aria-label="Add to cart"
                      >
                        <FaCartPlus />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <div className="w-full bg-gray-50 rounded-lg z-0 h-full flex flex-col overflow-hidden">
      <Carousel
        showStatus={false}
        showArrows={false}
        showThumbs={false}
        showIndicators={false}
        infiniteLoop
        autoPlay
        interval={3000}
        swipeable={false}
        stopOnHover={false}
        emulateTouch={false}
        className="h-full"
      >
        {/* Fixed height for consistent display - matches sidebar height */}
        <div className="relative w-full h-full min-h-[256px] sm:min-h-[320px] md:min-h-[400px] lg:min-h-[500px] xl:min-h-[560px]">
          <Image
            src={img1}
            alt="Slide 1"
            fill
            priority
            fetchPriority="high"
            className="w-full h-full object-contain"
            style={{ objectPosition: 'top center' }}
          />
        </div>

        <div className="relative w-full h-full min-h-[256px] sm:min-h-[320px] md:min-h-[400px] lg:min-h-[500px] xl:min-h-[560px]">
          <Image
            src={img2}
            alt="Slide 2"
            fill
            priority
            fetchPriority="high"
            className="w-full h-full object-contain"
            style={{ objectPosition: 'top center' }}
          />
        </div>

        <div className="relative w-full h-full min-h-[256px] sm:min-h-[320px] md:min-h-[400px] lg:min-h-[500px] xl:min-h-[560px]">
          <Image
            src={img3}
            alt="Slide 3"
            fill
            priority
            fetchPriority="high"
            className="w-full h-full object-contain"
            style={{ objectPosition: 'top center' }}
          />
        </div>
      </Carousel>
    </div>
  );
};

const PageLayout = () => {
  return (
    <div className="w-full max-w-full mx-auto px-2 sm:px-4 lg:px-8 py-2 sm:py-3">
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 items-start min-[1000px]:items-stretch min-[1413px]:items-start xl:items-stretch">
        {/* Hero Images - Larger grid (8 columns on large screens, full width on medium) */}
        <div className="col-span-1 lg:col-span-8 order-1 flex">
          <Hero />
        </div>
        {/* Sidebar - Smaller grid (4 columns on large screens, full width on medium) */}
        <div className="col-span-1 lg:col-span-4 order-2 flex">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default PageLayout;
