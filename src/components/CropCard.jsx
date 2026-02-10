import React from "react";

export default function CropCard({ crop, onBuy, className = "" }) {
  return (
    <div
      className={`flex flex-col justify-between p-5 bg-white shadow rounded-2xl hover:shadow-lg ${className}`}
    >
      <img
        src={crop.image}
        alt={crop.name}
        className="object-cover w-full h-32 mb-4 rounded-xl"
      />
      <div>
        <h3 className="text-xl font-semibold text-green-700 dark:text-green-400">{crop.name}</h3>
        <p className="text-gray-600 dark:text-gray-300">Type: {crop.type}</p>
        <p className="text-gray-600 dark:text-gray-300">Quantity: {crop.quantity} kg</p>
        <p className="text-gray-600 dark:text-gray-300">Price: PKR {crop.price}/kg</p>
      </div>
      <button
        onClick={() => onBuy(crop)}
        className="py-2 mt-4 text-white bg-green-600 rounded-xl hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600"
      >
        Buy
      </button>
    </div>
  );
}
