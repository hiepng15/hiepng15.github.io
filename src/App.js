import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Work from './Work';
import WhatsNext from './WhatsNext';
import Social from './Social';
import Footer from './Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    let isPageLoaded = false;
    let loadingStarted = false;

    const startLoadingAnimation = () => {
      if (!loadingStarted) {
        loadingStarted = true;
        // Bắt đầu hiệu ứng loading sau khi page load xong
        setTimeout(() => {
          setIsFading(true);
          setTimeout(() => {
            setIsLoading(false);
            setShowContent(true);
          }, 500); // Giảm từ 750ms xuống 500ms
        }, 1000); // Giảm từ 1500ms xuống 1000ms
      }
    };

    const handleLoad = () => {
      isPageLoaded = true;
      // Đợi thêm 200ms để đảm bảo tất cả resources đã load
      setTimeout(() => {
        startLoadingAnimation();
      }, 200); // Giảm từ 300ms xuống 200ms
    };

    // Kiểm tra nếu page đã load sẵn
    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    // Fallback: nếu load event không trigger sau 6 giây
    const fallbackTimer = setTimeout(() => {
      if (!isPageLoaded) {
        startLoadingAnimation();
      }
    }, 6000); // Giảm từ 8000ms xuống 6000ms

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="App">
      {/* Loading Overlay */}
      {isLoading && (
        <div className={`loading-overlay ${isFading ? 'fading' : ''}`}>
          <div className="loading-content">
            <div className="loading-logo">
              <img
                src="/favicon.svg"
                alt="Loading..."
                onError={(event) => { event.currentTarget.hidden = true; }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Website Content - chỉ hiển thị sau khi loading xong */}
      {showContent && (
        <div className="website-content show">
          <Header />
          <main>
            <Hero />
            <About />
            <Experience />
            <Work />
            <WhatsNext />
          </main>
          <Social />
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
