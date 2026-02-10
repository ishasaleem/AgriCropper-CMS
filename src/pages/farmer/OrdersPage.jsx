import { useState } from "react";
import OrderCard from "../../components/OrderCard";
import ExportCSV from "../../components/ExportCSV";
import Pagination from "../../components/Pagination";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function OrdersPage() {
  const [orders, setOrders] = useState([
    { id: 1, crop: "Wheat", quantity: 50, price: 80, status: "Pending" },
    { id: 2, crop: "Corn", quantity: 20, price: 60, status: "Pending" },
    { id: 3, crop: "Rice", quantity: 30, price: 100, status: "Approved" },
    { id: 4, crop: "Tomato", quantity: 25, price: 50, status: "Pending" },
    { id: 5, crop: "Carrot", quantity: 40, price: 70, status: "Approved" },
    { id: 6, crop: "Apple", quantity: 15, price: 90, status: "Pending" },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 3; // adjust as needed

  const handleUpdateStatus = (order, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status } : o))
    );
  };

  // Filtered data for current page
  const indexOfLast = currentPage * ordersPerPage;
  const indexOfFirst = indexOfLast - ordersPerPage;
  const currentOrders = orders.slice(indexOfFirst, indexOfLast);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const statusData = [
    { name: "Pending", value: orders.filter((o) => o.status === "Pending").length },
    { name: "Approved", value: orders.filter((o) => o.status === "Approved").length },
  ];

  const COLORS = ["#facc15", "#16a34a"];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-green-700">Orders</h1>

        {/* Export CSV */}
        <ExportCSV data={orders} filename="orders_export.csv" />
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {currentOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            role="farmer"
            onUpdateStatus={handleUpdateStatus}
          />
        ))}
      </div>

      {/* Pagination */}
      {orders.length > ordersPerPage && (
        <Pagination
          totalItems={orders.length}
          itemsPerPage={ordersPerPage}
          currentPage={currentPage}
          onPageChange={paginate}
        />
      )}

      {/* Orders Status Chart */}
      <div className="p-6 bg-white shadow-md dark:bg-gray-800 rounded-xl">
        <h2 className="mb-4 text-xl font-semibold text-green-700 dark:text-green-300">
          Orders Status Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {statusData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
