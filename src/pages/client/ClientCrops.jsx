import { useState, useMemo } from "react";
import Notifications from "../../components/Notifications";
import { Link } from "react-router-dom";

import WheatImg from "../../assets/crops/wheat.jfif";
import CornImg from "../../assets/crops/corn.jpg";
import TomatoImg from "../../assets/crops/tomatoes.jpg";
import PotatoImg from "../../assets/crops/potato.jfif";
import AppleImg from "../../assets/crops/apple.webp";

export default function ClientCrops() {
  const [notify, setNotify] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  const crops = [
    { id: 1, name: "Wheat", type: "Grain", quantity: 100, price: 80 },
    { id: 2, name: "Corn", type: "Grain", quantity: 50, price: 60 },
    { id: 3, name: "Tomato", type: "Vegetable", quantity: 200, price: 30 },
    { id: 4, name: "Potato", type: "Vegetable", quantity: 150, price: 25 },
    { id: 5, name: "Apple", type: "Fruit", quantity: 70, price: 120 },
  ];

  const cropImages = {
    Wheat: WheatImg,
    Corn: CornImg,
    Tomato: TomatoImg,
    Potato: PotatoImg,
    Apple: AppleImg,
  };

  const filtered = useMemo(() => {
    return crops.filter(
      (c) =>
        (filterType === "All" || c.type === filterType) &&
        c.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, filterType]);

  const handleBuy = (crop) => {
    setNotify({ message: `${crop.name} added to orders`, type: "success" });
    setTimeout(() => setNotify(null), 3000);
  };

  return (
    <div className="min-h-screen p-6 bg-green-50">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-green-700">Browse Crops</h1>
        <Link
          to="/client"
          className="px-4 py-2 text-white bg-green-600 rounded-xl hover:bg-green-700"
        >
          Dashboard
        </Link>
      </div>

      {notify && <Notifications {...notify} />}

      {/* Search & Filter */}
      <div className="flex flex-col gap-4 mb-6 md:flex-row">
        <input
          type="text"
          placeholder="Search crops..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded-xl"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 border rounded-xl"
        >
          <option>All</option>
          <option>Grain</option>
          <option>Vegetable</option>
          <option>Fruit</option>
        </select>
      </div>

      {/* Crops */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {filtered.map((crop) => (
          <div
            key={crop.id}
            className="p-5 bg-white shadow rounded-2xl hover:shadow-lg"
          >
            <img
              src={cropImages[crop.name]}
              alt={crop.name}
              className="object-cover w-full h-32 mb-3 rounded-xl"
            />
            <h3 className="text-xl font-semibold text-green-700">
              {crop.name}
            </h3>
            <p className="text-gray-600">Type: {crop.type}</p>
            <p className="text-gray-600">Qty: {crop.quantity} kg</p>
            <p className="text-gray-600">PKR {crop.price}/kg</p>

            <button
              onClick={() => handleBuy(crop)}
              className="w-full py-2 mt-4 text-white bg-green-600 rounded-xl hover:bg-green-700"
            >
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
