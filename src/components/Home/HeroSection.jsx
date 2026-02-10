/* eslint-disable no-unused-vars */
import React from "react";
import { Link } from "react-router-dom"; // <-- import Link
import farm from "../../images/farm.webp";

export default function HeroSection() {
  return (
    <section className="flex items-center min-h-screen bg-green-50">
      <div className="container flex flex-col items-center px-6 mx-auto md:flex-row md:px-0">
        
        {/* Left: Text */}
        <div className="mb-10 md:w-1/2 md:mb-0">
          <h1 className="mb-4 text-4xl font-bold text-green-800 md:text-5xl">
            Empowering Farmers & Buyers
          </h1>
          <p className="mb-6 text-lg text-green-700">
            Connect with local farmers, browse fresh crops, and manage orders easily through our smart marketplace.
          </p>
          <div className="flex gap-4">
         <Link
    to="/client/crops"
    className="px-6 py-3 text-white transition bg-green-700 rounded-lg hover:bg-green-800"
  >
    Explore Crops
  </Link>
            <Link 
              to="/login" 
              className="flex items-center justify-center px-6 py-3 text-green-700 transition border border-green-700 rounded-lg hover:bg-green-100"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Right: Image */}
        <div className="md:w-1/2">
          <img src={farm} alt="Hero" className="shadow-lg rounded-xl" />
        </div>

      </div>
    </section>
  );
}
