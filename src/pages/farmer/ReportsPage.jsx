import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export default function ReportsPage() {
  // Dummy data
  const crops = [
    { id: 1, name: "Wheat" },
    { id: 2, name: "Corn" },
    { id: 3, name: "Rice" },
  ];

  const orders = [
    { id: 1, crop: "Wheat", quantity: 50, price: 80, status: "Pending" },
    { id: 2, crop: "Corn", quantity: 20, price: 60, status: "Approved" },
    { id: 3, crop: "Rice", quantity: 10, price: 100, status: "Approved" },
  ];

  // Prepare reports data
  const reportsData = crops.map((crop) => {
    const soldOrders = orders.filter(
      (o) => o.crop === crop.name && o.status === "Approved"
    );
    const soldQty = soldOrders.reduce((sum, o) => sum + o.quantity, 0);
    const revenue = soldOrders.reduce((sum, o) => sum + o.quantity * o.price, 0);
    return { crop: crop.name, sold: soldQty, revenue };
  });

  return (
    <div className="space-y-6">
      <h1 className="mb-8 text-3xl font-bold text-green-700">Reports</h1>

      {/* Sales & Revenue Bar Chart */}
      <div className="p-6 bg-white shadow-md dark:bg-gray-800 rounded-xl">
        <h2 className="mb-4 text-xl font-semibold text-green-700 dark:text-green-300">
          Sales & Revenue per Crop
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={reportsData}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="crop" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sold" name="Sold Quantity" fill="#facc15" />
            <Bar dataKey="revenue" name="Revenue (PKR)" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
