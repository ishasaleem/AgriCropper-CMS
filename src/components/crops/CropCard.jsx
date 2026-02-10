export default function CropCard({ crop }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={crop.image}
        alt={crop.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold text-green-800">
          {crop.name}
        </h3>
        <p className="text-green-600 text-sm">{crop.type}</p>

        <div className="mt-3 text-sm text-gray-600">
          📍 {crop.location}
        </div>

        <div className="mt-3 font-bold text-green-700">
          {crop.price}
        </div>

        <button className="mt-4 w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition">
          View Details
        </button>
      </div>
    </div>
  );
}
