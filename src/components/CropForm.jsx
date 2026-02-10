import { useState} from "react";

export default function CropForm({ crop, onSave, onCancel }) {
  const [name, setName] = useState(crop?.name || "");
  const [quantity, setQuantity] = useState(crop?.quantity || "");
  const [price, setPrice] = useState(crop?.price || "");
  const [location, setLocation] = useState(crop?.location || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !quantity || !price || !location) {
      alert("Please fill all fields");
      return;
    }
    onSave({ id: crop?.id || Date.now(), name, quantity, price, location });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-96 p-6">
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          {crop ? "Edit Crop" : "Add Crop"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
          <input
            type="text"
            placeholder="Crop Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="number"
            placeholder="Quantity (kg)"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="number"
            placeholder="Price (PKR/kg)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <div className="flex justify-end space-x-2 mt-2">
            <button
              type="button"
              onClick={onCancel}
              className="py-2 px-4 rounded-lg border hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
