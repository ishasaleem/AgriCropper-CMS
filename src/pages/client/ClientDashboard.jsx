/* eslint-disable no-unused-vars */
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Notifications from "../../components/Notifications";
import Pagination from "../../components/Pagination";
import ExportCSV from "../../components/ExportCSV";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const ITEMS_PER_PAGE = 5;

export default function ClientDashboard() {
  const [orders, setOrders] = useState([
    { id: 1, crop: "Wheat", quantity: 2, price: 160, status: "Pending" },
    { id: 2, crop: "Tomato", quantity: 5, price: 150, status: "Delivered" },
    { id: 3, crop: "Corn", quantity: 3, price: 180, status: "Delivered" },
    { id: 4, crop: "Potato", quantity: 10, price: 250, status: "Pending" },
    { id: 5, crop: "Apple", quantity: 4, price: 480, status: "Delivered" },
    { id: 6, crop: "Rice", quantity: 6, price: 360, status: "Pending" },
  ]);

  const [notify, setNotify] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  /* ---------------- STATS ---------------- */
  const stats = {
    Pending: orders.filter((o) => o.status === "Pending").length,
    Delivered: orders.filter((o) => o.status === "Delivered").length,
  };

  const chartData = [
    { name: "Pending", value: stats.Pending, color: "#FBBF24" },
    { name: "Delivered", value: stats.Delivered, color: "#10B981" },
  ];

  /* ---------------- PAGINATION ---------------- */
  const totalPages = Math.ceil(orders.length / ITEMS_PER_PAGE);

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return orders.slice(start, start + ITEMS_PER_PAGE);
  }, [orders, currentPage]);

  /* ---------------- ACTIVITY ---------------- */
  const recentActivity = useMemo(
    () =>
      orders
        .slice(-3)
        .reverse()
        .map((o) => `Order for ${o.crop} (${o.status})`),
    [orders]
  );

  return (
    <div className="min-h-screen p-6 bg-green-50">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-green-700">
          Client Dashboard
        </h1>
        <Link
          to="/client/crops"
          className="px-4 py-2 text-white bg-green-600 rounded-xl hover:bg-green-700"
        >
          Browse Crops
        </Link>
      </div>

      {notify && <Notifications {...notify} />}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-3">
        <Stat title="Pending Orders" value={stats.Pending} color="#FBBF24" />
        <Stat title="Delivered Orders" value={stats.Delivered} color="#10B981" />
        <Stat title="Total Orders" value={orders.length} color="#3B82F6" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2">
        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="mb-4 font-semibold">Order Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value">
                {chartData.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="mb-4 font-semibold">Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={chartData} dataKey="value" outerRadius={90} label>
                {chartData.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Table */}
      <div className="p-6 mb-8 bg-white shadow rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Order History</h2>
          <ExportCSV data={orders} filename="client-orders.csv" />
        </div>

        <table className="w-full text-left border">
          <thead className="bg-green-100">
            <tr>
              <th className="p-2">Crop</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Price</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="p-2">{o.crop}</td>
                <td className="p-2">{o.quantity}</td>
                <td className="p-2">PKR {o.price}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 text-sm rounded ${
                      o.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Recent Activity */}
      <div className="p-6 bg-white shadow rounded-xl">
        <h2 className="mb-3 font-semibold">Recent Activity</h2>
        <ul className="text-gray-600 list-disc list-inside">
          {recentActivity.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- STAT CARD ---------------- */
function Stat({ title, value, color }) {
  return (
    <div className="p-4 bg-white shadow rounded-xl">
      <p className="text-gray-500">{title}</p>
      <p className="text-2xl font-bold" style={{ color }}>
        {value}
      </p>
    </div>
  );
}
