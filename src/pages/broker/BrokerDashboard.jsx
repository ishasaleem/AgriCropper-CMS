import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import Notifications from "../../components/Notifications"; // Import notification

export default function BrokerDashboard() {
  const [notification, setNotification] = useState(null); // Notification state

  const showNotification = (message, type = "success", duration = 3000) => {
    setNotification({ message, type, duration });
  };

  const listings = [
    { status: "pending" },
    { status: "approved" },
    { status: "approved" },
    { status: "sold" },
  ];

  const stats = {
    pending: listings.filter((l) => l.status === "pending").length,
    approved: listings.filter((l) => l.status === "approved").length,
    sold: listings.filter((l) => l.status === "sold").length,
  };

  const chartData = [
    { name: "Pending", value: stats.pending, color: "#FBBF24" }, // Yellow
    { name: "Approved", value: stats.approved, color: "#10B981" }, // Green
    { name: "Sold", value: stats.sold, color: "#3B82F6" }, // Blue
  ];

  return (
    <>
      {/* Notification */}
      {notification && (
        <Notifications
          message={notification.message}
          type={notification.type}
          duration={notification.duration}
        />
      )}

      <div className="min-h-screen p-6 bg-green-50">
        <h1 className="mb-6 text-3xl font-bold text-green-700">
          Broker Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 mb-8 md:grid-cols-3">
          <Stat title="Pending Listings" value={stats.pending} color="#FBBF24" />
          <Stat title="Approved Listings" value={stats.approved} color="#10B981" />
          <Stat title="Sold Listings" value={stats.sold} color="#3B82F6" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2">
          {/* Bar Chart */}
          <div className="p-6 bg-white shadow rounded-xl">
            <h2 className="mb-4 font-semibold">Listings Status (Bar)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value">
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="p-6 bg-white shadow rounded-xl">
            <h2 className="mb-4 font-semibold">Listings Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Manage Listings Button */}
        <div>
          <Link
            to="/broker/listings"
            onClick={() => showNotification("Navigating to Manage Listings", "info")}
            className="inline-flex items-center gap-2 px-6 py-3 text-white bg-green-600 shadow rounded-xl hover:bg-green-700"
          >
            📦 Manage Listings
          </Link>
        </div>
      </div>
    </>
  );
}

function Stat({ title, value, color }) {
  return (
    <div className="p-4 bg-white shadow rounded-xl">
      <p className="text-gray-500">{title}</p>
      <p className="text-2xl font-bold" style={{ color }}>{value}</p>
    </div>
  );
}
