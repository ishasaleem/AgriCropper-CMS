import React from "react";
import { Link } from "react-router-dom";

export default function BrokerListings() {
  const [listings, setListings] = React.useState([
    {
      id: 1,
      crop: "Wheat",
      farmer: "Ali",
      quantity: 100,
      price: 80,
      status: "pending",
    },
    {
      id: 2,
      crop: "Corn",
      farmer: "Sara",
      quantity: 50,
      price: 60,
      status: "approved",
    },
  ]);

  const updateStatus = (id, status) => {
    setListings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const updatePrice = (id, price) => {
    setListings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, price } : item))
    );
  };

  return (
    <>

      <div className="min-h-screen p-6 bg-green-50">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-green-700">Manage Listings</h1>

          <Link
            to="/broker"
            className="px-4 py-2 text-white transition bg-green-600 rounded shadow hover:bg-green-700"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white shadow rounded-xl">
          <table className="w-full text-left">
            <thead className="bg-green-100">
              <tr>
                <th className="p-3">Crop</th>
                <th className="p-3">Farmer</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Price</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {listings.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-3">{item.crop}</td>
                  <td className="p-3">{item.farmer}</td>
                  <td className="p-3">{item.quantity} kg</td>
                  <td className="p-3">PKR {item.price}</td>
                  <td className="p-3 capitalize">{item.status}</td>

                  <td className="p-3 space-x-2">
                    {item.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(item.id, "approved")}
                          className="px-3 py-1 text-white bg-green-600 rounded"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(item.id, "rejected")}
                          className="px-3 py-1 text-white bg-red-600 rounded"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {item.status === "approved" && (
                      <>
                        <button
                          onClick={() =>
                            updatePrice(item.id, item.price + 5)
                          }
                          className="px-3 py-1 text-white bg-blue-600 rounded"
                        >
                          Increase Price
                        </button>
                        <button
                          onClick={() => updateStatus(item.id, "sold")}
                          className="px-3 py-1 text-white bg-green-600 rounded"
                        >
                          Mark Sold
                        </button>
                      </>
                    )}

                    {item.status === "sold" && (
                      <span className="font-semibold text-green-700">
                        Completed
                      </span>
                    )}

                    {item.status === "rejected" && (
                      <span className="font-semibold text-red-600">
                        Rejected
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

     
    </>
  );
}
