// src/components/Home/FeaturedCropImage.jsx
import React from "react";
import cropimage from "../../images/cropimage.jpeg"; // replace with your crop image

export default function FeaturedCropImage() {
  return (
    <section className="relative w-full h-96 md:h-[500px]">
      <img
        src={cropimage}
        alt="Featured Crop"
        className="object-cover w-full h-full"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-green-900 bg-opacity-30">
        <h2 className="text-3xl font-bold text-center text-white md:text-5xl">
         
        </h2>
      </div>
    </section>
  );
}
