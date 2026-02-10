import React from "react";
import CropCard from "../crops/CropCard";
import { crops } from "../../data/crops";

export default function FeaturedCrops() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="container px-6 mx-auto text-center">
        {/* Section Heading */}
        <h2 className="mb-4 text-4xl font-bold text-green-800">
          Featured Crops
        </h2>
        <p className="mb-12 text-lg text-green-700">
          Discover the freshest crops from local farmers, handpicked for you!
        </p>

        {/* Crop Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {crops.map((crop) => (
            <div
              key={crop.id}
              className="transition transform hover:scale-105 hover:shadow-xl"
            >
              <CropCard crop={crop} />
            </div>
          ))}
        </div>

        {/* Call-to-Action Button */}
        <div className="mt-12">
          <a
            href="/client/crops"
            className="inline-block px-8 py-3 font-semibold text-white transition bg-green-700 rounded-lg shadow hover:bg-green-800 hover:shadow-lg"
          >
            View All Crops
          </a>
        </div>
      </div>

      {/* Decorative Curve at Bottom */}
      <div className="absolute bottom-0 w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 100"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20"
        >
          <path
            fill="#ffffff"
            d="M0,0 C480,100 960,0 1440,100 L1440,0 L0,0 Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
