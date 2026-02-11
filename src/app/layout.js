import { Rubik, Inter, Quicksand } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./pages/Shared/Cart/CartProvider";
import Providers from "./providers";
import Navbar from "./pages/Navbar/Navbar";
import Footer from "./pages/Shared/Footer/Footer";
import Image from "next/image";
import { Analytics } from "@vercel/analytics/next";
import { ToastContainer } from 'react-toastify';
import ToastifyLoader from './components/ToastifyLoader';

const inter = Quicksand({ subsets: ["latin"] });
const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose the weights you need
  variable: "--font-rubik", // creates a CSS variable
});

export const metadata = {
  title: "Better",
  description: "Bulk Prices Better Choices",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="../../public/favicon.ico" />
        {/* Resource Hints - Preconnect to third-party origins */}
        <link rel="preconnect" href="https://civil-oriole-33.clerk.accounts.dev" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://better-new-server.vercel.app" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://connect.facebook.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://civil-oriole-33.clerk.accounts.dev" />
        <link rel="dns-prefetch" href="https://better-new-server.vercel.app" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        {/* Meta Pixel Code - Deferred Loading */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function loadFacebookPixel() {
                  if (window.fbq) return;
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '921277809975955');
                  fbq('track', 'PageView');
                }
                
                // Defer loading until browser is idle or after page load
                if (window.requestIdleCallback) {
                  requestIdleCallback(loadFacebookPixel, { timeout: 2000 });
                } else {
                  // Fallback for browsers without requestIdleCallback
                  setTimeout(loadFacebookPixel, 1000);
                }
              })();
            `,
          }}
        />
        <noscript>
          <Image
            height={1}
            width={1}
            style={{ display: "none" }}
            alt="" // Add an empty alt for accessibility
            src="https://www.facebook.com/tr?id=921277809975955&ev=PageView&noscript=1"
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body className={`${rubik.variable}`}>
        <Providers>
          <CartProvider>
            <div className="fixed top-0 left-0 w-full z-50">
              <Navbar />
            </div>

            <main className="pt-16 sm:pt-20 md:pt-24 lg:pt-28 xl:pt-32">
              {children}
            </main>

            <Analytics />
            <Footer />
            <ToastifyLoader />
            <ToastContainer 
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
            />
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
