import React from "react";
import { FaSeedling, FaShoppingCart, FaChartLine, FaUsers } from "react-icons/fa";

const features = [
  {
    icon: <FaSeedling size={30} className="text-green-700" />,
    title: "Browse Crops",
    description: "Explore fresh crops from local farmers with detailed information and pricing."
  },
  {
    icon: <FaShoppingCart size={30} className="text-green-700" />,
    title: "Place Orders",
    description: "Easily add crops to your cart and place orders directly with farmers."
  },
  {
    icon: <FaChartLine size={30} className="text-green-700" />,
    title: "Track Orders",
    description: "Monitor your order status in real-time and get notifications."
  },
  {
    icon: <FaUsers size={30} className="text-green-700" />,
    title: "Manage Roles",
    description: "Admins and brokers can manage users and assign roles efficiently."
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-green-800 mb-12 text-center">
          Our Core Features
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-green-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-green-700 mb-2">{feature.title}</h3>
              <p className="text-green-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
