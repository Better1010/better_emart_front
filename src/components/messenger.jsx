import { useEffect, useState } from 'react';

const Messenger = () => {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // Load SDK only when user interacts or after initial delay
    const loadSDK = () => {
      if (typeof window === 'undefined' || window.FB) return;
      
      window.fbAsyncInit = function () {
        if (window.FB) {
          window.FB.init({
            xfbml: true,
            version: 'v10.0',
          });
        }
      };

      // Load the Facebook SDK asynchronously with defer
      (function (d, s, id) {
        if (d.getElementById(id)) return;
        var js,
          fjs = d.getElementsByTagName(s)[0];
        js = d.createElement(s);
        js.id = id;
        js.async = true;
        js.defer = true;
        js.src = 'https://connect.facebook.net/en_US/sdk.js';
        if (fjs && fjs.parentNode) {
          fjs.parentNode.insertBefore(js, fjs);
        }
      })(document, 'script', 'facebook-jssdk');
    };

    // Trigger loading on user interaction
    const handleInteraction = () => {
      if (!shouldLoad) {
        setShouldLoad(true);
        // Use requestIdleCallback if available, otherwise setTimeout
        if (window.requestIdleCallback) {
          requestIdleCallback(loadSDK, { timeout: 2000 });
        } else {
          setTimeout(loadSDK, 500);
        }
      }
    };

    // Add event listeners for user interaction (passive for better performance)
    const events = ['mousemove', 'scroll', 'touchstart', 'click'];
    events.forEach(event => {
      window.addEventListener(event, handleInteraction, { once: true, passive: true });
    });

    // Fallback: load after delay if user hasn't interacted
    const fallbackTimer = setTimeout(() => {
      if (!shouldLoad) {
        setShouldLoad(true);
        if (window.requestIdleCallback) {
          requestIdleCallback(loadSDK, { timeout: 3000 });
        } else {
          setTimeout(loadSDK, 2000);
        }
      }
    }, 3000);

    return () => {
      events.forEach(event => {
        window.removeEventListener(event, handleInteraction);
      });
      clearTimeout(fallbackTimer);
    };
  }, [shouldLoad]);

  // Load SDK when shouldLoad becomes true
  useEffect(() => {
    if (shouldLoad && typeof window !== 'undefined' && !window.FB) {
      const loadSDK = () => {
        if (window.FB) return;
        
        window.fbAsyncInit = function () {
          if (window.FB) {
            window.FB.init({
              xfbml: true,
              version: 'v10.0',
            });
          }
        };

        (function (d, s, id) {
          if (d.getElementById(id)) return;
          var js,
            fjs = d.getElementsByTagName(s)[0];
          js = d.createElement(s);
          js.id = id;
          js.async = true;
          js.defer = true;
          js.src = 'https://connect.facebook.net/en_US/sdk.js';
          if (fjs && fjs.parentNode) {
            fjs.parentNode.insertBefore(js, fjs);
          }
        })(document, 'script', 'facebook-jssdk');
      };

      if (window.requestIdleCallback) {
        requestIdleCallback(loadSDK, { timeout: 2000 });
      } else {
        setTimeout(loadSDK, 500);
      }
    }
  }, [shouldLoad]);

  return (
    <div 
      className="fb-customerchat" 
      data-attribution="setup_tool" 
      data-page-id="111752920959492"
    >
      {/* Messenger chatbox will be loaded here */}
    </div>
  );
};

export default Messenger;
