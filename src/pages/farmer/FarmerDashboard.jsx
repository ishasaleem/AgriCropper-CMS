import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function FarmerDashboard() {
  const navigate = useNavigate();

  // Dummy data for stats (replace with API later)
  const stats = [
    { title: "Total Crops", value: 12 },
    { title: "Pending Orders", value: 5 },
    { title: "Approved Orders", value: 8 },
    { title: "Revenue", value: "PKR 250,000" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-green-50 dark:bg-gray-900">

        {/* Header with Navigation */}
        <div className="flex flex-col items-center justify-between mb-8 space-y-4 md:flex-row md:space-y-0">
          <h1 className="text-3xl font-bold text-green-700 dark:text-green-400">
            Farmer Dashboard
          </h1>

          <div className="flex space-x-4">
            <button
              onClick={() => navigate("/farmer/crops")}
              className="px-4 py-2 text-white bg-green-600 rounded-lg shadow hover:bg-green-700"
            >
              My Crops
            </button>
            <button
              onClick={() => navigate("/farmer/orders")}
              className="px-4 py-2 text-white bg-green-600 rounded-lg shadow hover:bg-green-700"
            >
              Orders
            </button>
            <button
              onClick={() => navigate("/farmer/reports")}
              className="px-4 py-2 text-white bg-green-600 rounded-lg shadow hover:bg-green-700"
            >
              Reports
            </button>
            <button
              onClick={() => navigate("/farmer/settings")}
              className="px-4 py-2 text-white bg-green-600 rounded-lg shadow hover:bg-green-700"
            >
              Settings
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 md:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 text-center bg-white shadow dark:bg-gray-800 rounded-xl"
            >
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                {stat.title}
              </h2>
              <p className="mt-2 text-2xl font-bold text-green-600">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          <div
            onClick={() => navigate("/farmer/crops")}
            className="p-6 transition shadow cursor-pointer bg-green-50 dark:bg-gray-700 rounded-xl hover:bg-green-100 dark:hover:bg-gray-600"
          >
            <h3 className="text-lg font-semibold text-green-700 dark:text-green-300">
              Manage Crops
            </h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Add, edit, or delete your crops
            </p>
          </div>

          <div
            onClick={() => navigate("/farmer/orders")}
            className="p-6 transition shadow cursor-pointer bg-green-50 dark:bg-gray-700 rounded-xl hover:bg-green-100 dark:hover:bg-gray-600"
          >
            <h3 className="text-lg font-semibold text-green-700 dark:text-green-300">
              Orders
            </h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              View, approve, or reject orders
            </p>
          </div>

          <div
            onClick={() => navigate("/farmer/reports")}
            className="p-6 transition shadow cursor-pointer bg-green-50 dark:bg-gray-700 rounded-xl hover:bg-green-100 dark:hover:bg-gray-600"
          >
            <h3 className="text-lg font-semibold text-green-700 dark:text-green-300">
              Reports
            </h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              View crop and sales reports
            </p>
          </div>

          <div
            onClick={() => navigate("/farmer/settings")}
            className="p-6 transition shadow cursor-pointer bg-green-50 dark:bg-gray-700 rounded-xl hover:bg-green-100 dark:hover:bg-gray-600"
          >
            <h3 className="text-lg font-semibold text-green-700 dark:text-green-300">
              Settings
            </h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Manage profile and preferences
            </p>
          </div>
        </div>
     
     
    </div>
  );
}
