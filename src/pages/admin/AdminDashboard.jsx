/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaUsers,
  FaSeedling,
  FaShoppingCart,
  FaMoneyBillWave,
  FaArrowUp,
  FaArrowDown,
  FaChartLine,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

import Notifications from "../../components/Notifications"; // import notification

/* ====================== Stats Data ====================== */
const stats = [
  { title: "Total Users", value: 16, trend: 12, icon: <FaUsers size={22} />, color: "green" },
  { title: "Total Crops", value: 75, trend: -4, icon: <FaSeedling size={22} />, color: "blue" },
  { title: "Orders", value: 45, trend: 8, icon: <FaShoppingCart size={22} />, color: "yellow" },
  { title: "Revenue", value: 250000, trend: 18, icon: <FaMoneyBillWave size={22} />, color: "red" },
];

const systemStats = [
  { name: "Users", value: 16, color: "#22c55e" },
  { name: "Crops", value: 75, color: "#3b82f6" },
  { name: "Orders", value: 45, color: "#facc15" },
];

const revenueData = [
  { month: "Jan", revenue: 180000 },
  { month: "Feb", revenue: 210000 },
  { month: "Mar", revenue: 250000 },
  { month: "Apr", revenue: 230000 },
];

const colorClasses = {
  green: "border-green-500 text-green-600",
  blue: "border-blue-500 text-blue-600",
  yellow: "border-yellow-400 text-yellow-500",
  red: "border-red-500 text-red-600",
};

const quickActions = [
  { title: "Manage Users", icon: <FaUsers />, path: "/admin/users" },
  { title: "Add Crop", icon: <FaSeedling />, path: "/admin/add-crop" },
  { title: "Orders", icon: <FaShoppingCart />, path: "/admin/orders" },
  { title: "Reports", icon: <FaChartLine />, path: "/admin/reports" },
];

/* ====================== Motion Wrapper ====================== */
const MotionDiv = ({ children, delay = 0, className = "", ...props }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    {...props}
  >
    {children}
  </motion.div>
);

/* ====================== Admin Dashboard ====================== */
export default function AdminDashboard() {
  const navigate = useNavigate();

  // Notification state
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = "success", duration = 3000) => {
    setNotification({ message, type, duration });
  };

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

      <main className="p-6">
        <motion.h1
          className="mb-6 text-3xl font-bold text-green-700"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Admin Dashboard
        </motion.h1>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <MotionDiv
              key={stat.title}
              delay={index * 0.1}
              className={`bg-white p-5 rounded-xl shadow border-l-4 ${colorClasses[stat.color]} hover:shadow-xl transition`}
            >
              <div className="flex items-center justify-between">
                {stat.icon}
                <div
                  className={`flex items-center gap-1 text-sm ${
                    stat.trend >= 0 ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {stat.trend >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                  {Math.abs(stat.trend)}%
                </div>
              </div>

              <p className="mt-2 text-sm text-gray-500">{stat.title}</p>
              <p className="text-xl font-semibold">
                {stat.title === "Revenue"
                  ? `PKR ${stat.value.toLocaleString()}`
                  : stat.value}
              </p>
            </MotionDiv>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 mt-8 lg:grid-cols-2">
          <MotionDiv className="p-6 bg-white shadow rounded-xl">
            <h2 className="mb-4 text-lg font-semibold text-gray-700">
              System Statistics
            </h2>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={systemStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {systemStats.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                  <LabelList dataKey="value" position="top" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </MotionDiv>

          <MotionDiv className="p-6 bg-white shadow rounded-xl">
            <h2 className="mb-4 text-lg font-semibold text-gray-700">
              Revenue Trend
            </h2>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#22c55e" radius={[6, 6, 0, 0]}>
                  <LabelList dataKey="revenue" position="top" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </MotionDiv>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-700">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action, index) => (
              <MotionDiv
                key={action.title}
                delay={index * 0.1}
                className="p-4 transition bg-white shadow cursor-pointer rounded-xl hover:shadow-lg"
                onClick={() => {
                  navigate(action.path);
                  showNotification(`${action.title} clicked!`, "info"); // example notification
                }}
              >
                <div className="mb-2 text-2xl text-green-600">
                  {action.icon}
                </div>
                <p className="font-semibold text-gray-700">
                  {action.title}
                </p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
