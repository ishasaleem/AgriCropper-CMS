import React from "react";

const colorMap = {
  green: { border: "border-green-500", text: "text-green-600" },
  yellow: { border: "border-yellow-400", text: "text-yellow-500" },
  red: { border: "border-red-400", text: "text-red-500" },
  blue: { border: "border-blue-400", text: "text-blue-500" },
};

export default function StatCard({ title, value, color }) {
  const borderClass = colorMap[color]?.border || "border-gray-500";
  const textClass = colorMap[color]?.text || "text-gray-600";

  return (
    <div className="w-full md:w-1/4 p-2">
      <div className={`bg-white rounded-xl shadow p-4 ${borderClass}`}>
        <h6 className="text-gray-500">{title}</h6>
        <h2 className={`text-2xl font-bold ${textClass}`}>{value}</h2>
      </div>
    </div>
  );
}
