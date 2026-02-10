import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ViewOrders() {
  
  const [orders, setOrders] = useState([
    { id: 101, customer: "Isha Saleem", crop: "Wheat", quantity: 10, total: 5000, status: "Pending" },
    { id: 102, customer: "Alisha", crop: "Rice", quantity: 5, total: 3000, status: "Completed" },
    { id: 103, customer: "Ali Raza", crop: "Corn", quantity: 8, total: 4000, status: "Cancelled" },
    { id: 104, customer: "Sara Ali", crop: "Barley", quantity: 12, total: 6000, status: "Pending" },
    { id: 105, customer: "Lucy", crop: "Wheat", quantity: 7, total: 3500, status: "Pending" },
  ]);

  const [successMsg, setSuccessMsg] = useState("");

  // Status → Tailwind text color
  const statusColors = {
    Pending: "text-yellow-600",
    Completed: "text-green-600",
    Cancelled: "text-red-500",
  };

  // Handle status click
  const handleStatusClick = (id) => {
    setOrders((prevOrders) =>
      prevOrders.map((o) => {
        if (o.id === id) {
          let newStatus = "";
          if (o.status === "Pending") newStatus = "Completed";
          else if (o.status === "Completed") newStatus = "Cancelled";
          else newStatus = "Pending";

          setSuccessMsg(`Order ${id} status changed to ${newStatus}`);
          setTimeout(() => setSuccessMsg(""), 3000);

          return { ...o, status: newStatus };
        }
        return o;
      })
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 to-green-100">
     

      <main className="flex-1 p-6 flex flex-col items-center">
        {/* Page Header */}
        <div className="flex justify-between items-center w-full max-w-6xl mb-6">
          <h1 className="text-3xl font-bold text-green-700">View Orders</h1>
          <Link
            to="/admin"
            className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition shadow"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Toast */}
        {successMsg && (
          <div
            className="fixed top-5 right-5 bg-green-600 text-white px-4 py-2 rounded shadow-lg animate-slide-in cursor-pointer"
            onClick={() => setSuccessMsg("")}
          >
            {successMsg}
          </div>
        )}

        {/* Orders Table */}
        <div className="overflow-x-auto w-full max-w-6xl">
          <table className="min-w-full bg-white rounded-xl shadow-lg overflow-hidden">
            <thead className="bg-green-200">
              <tr>
                <th className="py-3 px-4 text-left">Order ID</th>
                <th className="py-3 px-4 text-left">Customer</th>
                <th className="py-3 px-4 text-left">Crop</th>
                <th className="py-3 px-4 text-left">Quantity</th>
                <th className="py-3 px-4 text-left">Total (PKR)</th>
                <th className="py-3 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-green-50 transition">
                  <td className="py-2 px-4">{order.id}</td>
                  <td className="py-2 px-4">{order.customer}</td>
                  <td className="py-2 px-4">{order.crop}</td>
                  <td className="py-2 px-4">{order.quantity}</td>
                  <td className="py-2 px-4">{order.total}</td>
                  <td
                    className={`py-2 px-4 font-semibold cursor-pointer ${statusColors[order.status]}`}
                    onClick={() => handleStatusClick(order.id)}
                  >
                    {order.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

    
    </div>
  );
}
