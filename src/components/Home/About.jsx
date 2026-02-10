// src/components/Home/AboutSection.jsx
import React from "react";
import aboutImg from "../../images/about-farm.webp"; // Add a relevant farm or CMS image

export default function AboutSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-6 mx-auto md:flex md:items-center md:gap-16">
        {/* Left: Text */}
        <div className="mb-10 md:w-1/2 md:mb-0">
          <h2 className="mb-6 text-4xl font-bold text-green-800">
            About AgriCropper
          </h2>
          <p className="mb-6 text-lg text-green-700">
            AgriCropper is a smart content management system for farmers, field
            officers, and managers. It ensures accurate data capture, identifies
            trends for insightful decisions, and streamlines internal processes
            while maintaining complete data integrity.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-green-700">
              <span className="inline-block w-3 h-3 bg-green-700 rounded-full"></span>
              Accurate Data Capture
            </li>
            <li className="flex items-center gap-3 text-green-700">
              <span className="inline-block w-3 h-3 bg-green-700 rounded-full"></span>
              Trend Analysis & Insights
            </li>
            <li className="flex items-center gap-3 text-green-700">
              <span className="inline-block w-3 h-3 bg-green-700 rounded-full"></span>
              Streamlined Internal Processes
            </li>
          </ul>
        </div>

        {/* Right: Image */}
        <div className="flex justify-center md:w-1/2 md:justify-end">
          <img
            src={aboutImg}
            alt="About AgriCropper"
            className="transition duration-700 transform shadow-2xl rounded-xl hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
