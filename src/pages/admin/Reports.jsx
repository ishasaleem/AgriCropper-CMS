import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// API integration will replace this dummy data in backend phase

const mockReportsData = [
  { month: "Jan", users: 50, orders: 20, revenue: 100000 },
  { month: "Feb", users: 70, orders: 25, revenue: 150000 },
  { month: "Mar", users: 120, orders: 45, revenue: 250000 },
  { month: "Apr", users: 90, orders: 30, revenue: 200000 },
];

// Calculate summary stats
const totalUsers = mockReportsData.reduce((sum, r) => sum + r.users, 0);
const totalOrders = mockReportsData.reduce((sum, r) => sum + r.orders, 0);
const totalRevenue = mockReportsData.reduce((sum, r) => sum + r.revenue, 0);

export default function Reports() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      

      <main className="flex flex-col items-center flex-1 p-6">
        {/* Page Header */}
        <div className="flex items-center justify-between w-full max-w-6xl mb-6">
          <h1 className="text-3xl font-bold text-green-700">Reports</h1>
          <Link
            to="/admin"
            className="px-4 py-2 text-white transition bg-green-600 rounded shadow hover:bg-green-700"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Summary Stats */}
        <div className="grid w-full max-w-6xl grid-cols-1 gap-6 mb-6 sm:grid-cols-3">
          <div className="flex flex-col items-center p-6 bg-white shadow-lg rounded-2xl">
            <h2 className="mb-2 text-gray-500">Total Users</h2>
            <p className="text-2xl font-bold text-green-600">{totalUsers}</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white shadow-lg rounded-2xl">
            <h2 className="mb-2 text-gray-500">Total Orders</h2>
            <p className="text-2xl font-bold text-blue-600">{totalOrders}</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white shadow-lg rounded-2xl">
            <h2 className="mb-2 text-gray-500">Total Revenue (PKR)</h2>
            <p className="text-2xl font-bold text-red-600">PKR {totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Users Chart */}
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <h2 className="mb-4 text-lg font-semibold text-gray-700">Users</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockReportsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Orders Chart */}
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <h2 className="mb-4 text-lg font-semibold text-gray-700">Orders</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockReportsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Chart */}
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <h2 className="mb-4 text-lg font-semibold text-gray-700">Revenue (PKR)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockReportsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(val) => `PKR ${val.toLocaleString()}`} />
                <Bar dataKey="revenue" fill="#ef4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>

   
    </div>
  );
}
