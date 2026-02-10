import React from "react";
import HeroSection from "../components/Home/HeroSection";
import FeaturedCrops from "../components/Home/FeaturedCrop";
import FeaturesSection from "../components/Home/FeatureSection";
import AboutSection from "../components/Home/About";

import StoriesSection from "../components/Home/StoriesSection";
import FeaturedCropImage from "../components/Home/FeaturedCropImage";
import Footer from "../components/Footer";

import banner from "../images/banner.jpg";

export default function Home() {
  return (
    <div>
      {/* Banner Image */}
      <section className="relative w-full h-64 md:h-96">
        <img
          src={banner}
          alt="AgriCrop Banner"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-green-900 bg-opacity-30">
          <h1 className="text-3xl font-bold text-center text-white md:text-5xl">
            Welcome to AgriCropper
          </h1>
        </div>
      </section>

      {/* Hero Section */}
      <HeroSection />

      {/* Featured Crops */}
      <FeaturedCrops />

      {/* Large Featured Crop Image */}
      <FeaturedCropImage />

      {/* Core Features */}
      <FeaturesSection />

      {/* About Section */}
      <AboutSection />

    

      {/* Farmers / Buyers Stories */}
      <StoriesSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
