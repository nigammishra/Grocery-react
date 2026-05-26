import React, { useState } from "react";

import { useEffect } from "react";

import { MagnifyingGlass } from "react-loader-spinner";
import FAQ from "./FooterElements/Faq";
import HeroSection from "../Component/HomeSections/HeroSection";
import AppDownloadBanner from "../Component/HomeSections/AppDownloadBanner";
import AdBanner from "../Component/HomeSections/AdBanners";
import CategoriesSection from "../Component/HomeSections/CategoriesSection";
import OfferBanner from "../Component/HomeSections/OfferBanner";
import DailyBestSells from "../Component/HomeSections/DailyBestSells";
import FeaturesSection from "../Component/HomeSections/FeaturesSection";
import BottomCategorySlider from "../Component/HomeSections/BottomCategorySlider";
import PopularProduct from "../ProductList/PopularProduct";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  // loading
  const [loaderStatus, setLoaderStatus] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setLoaderStatus(false);
    }, 1500);
  }, []);

  return (
    <div>
      <div>
        {loaderStatus ? (
          <div className="loader-container">
            <MagnifyingGlass
              visible={true}
              height="100"
              width="100"
              ariaLabel="magnifying-glass-loading"
              wrapperStyle={{}}
              wrapperclassName="magnifying-glass-wrapper"
              glassColor="#c0efff"
              color="#0aad0a"
            />
          </div>
        ) : (
          <>
            <>
              <div className="scroll-to-top">
                <button
                  onClick={scrollToTop}
                  className={`scroll-to-top-button ${isVisible ? "show" : ""}`}
                >
                  ↑
                </button>
              </div>
              <HeroSection />
              <AppDownloadBanner />
              <AdBanner />
              <CategoriesSection />
              <OfferBanner />
              <PopularProduct />
              <DailyBestSells />
              <FeaturesSection />
              <FAQ />
              <BottomCategorySlider />
            </>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
