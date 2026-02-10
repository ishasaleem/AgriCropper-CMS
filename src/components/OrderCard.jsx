export default function OrderCard({ order, role, onUpdateStatus }) {
  return (
    <div className="bg-white shadow rounded-xl p-4 mb-4 flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold text-green-700">{order.crop}</h3>
        <p className="text-gray-600">Quantity: {order.quantity} kg</p>
        <p className="text-gray-600">Price: PKR {order.price}</p>
        <p className="text-gray-500">Status: {order.status}</p>
      </div>
      {role === "farmer" && (
        <div className="flex space-x-2">
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded"
            onClick={() => onUpdateStatus(order, "Approved")}
          >
            Approve
          </button>
          <button
            className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
            onClick={() => onUpdateStatus(order, "Rejected")}
          >
            Reject
          </button>
        </div>
      )}
      {role === "client" && (
        <div>
          <span className="bg-green-200 text-green-700 py-1 px-3 rounded">
            {order.status}
          </span>
        </div>
      )}
    </div>
  );
}
