import React from "react";
import farmer1 from "../../images/farmer1.jpg";
import farmer2 from "../../images/farmer2.jpg";

export default function StoriesSection() {
  const stories = [
    {
      id: 1,
      name: "Ali Khan",
      role: "Farmer",
      text: "AgriCropper helped me sell my produce directly to buyers and save time!",
      image: farmer1,
    },
    {
      id: 2,
      name: "Imran Shah",
      role: "Farmer",
      text: "The platform makes managing my farm’s data and trends so simple!",
      image: farmer2,
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container px-6 mx-auto text-center">
        <h2 className="mb-12 text-4xl font-bold text-green-800">
          Farmers' & Buyers' Stories
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {stories.map((story) => (
            <div
              key={story.id}
              className="p-6 transition duration-500 transform bg-white shadow-lg rounded-xl hover:scale-105 hover:shadow-2xl"
            >
              <div className="relative mb-4">
                <span className="absolute text-5xl text-green-200 -top-3 -left-3">&ldquo;</span>
                <img
                  src={story.image}
                  alt={story.name}
                  className="object-cover w-24 h-24 mx-auto mb-4 border-4 border-green-700 rounded-full"
                />
              </div>
              <h3 className="text-xl font-semibold text-green-700">{story.name}</h3>
              <p className="mb-2 text-green-600">{story.role}</p>
              <p className="italic text-green-600">"{story.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
