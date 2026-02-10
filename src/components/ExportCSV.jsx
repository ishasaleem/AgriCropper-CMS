import { FaFileCsv } from "react-icons/fa";

const ExportCSV = ({ data, filename = "data.csv" }) => {
  const exportToCSV = () => {
    if (!data || !data.length) return;

    const headers = Object.keys(data[0]).join(",");
    const rows = data.map(row =>
      Object.values(row)
        .map(value => `"${value}"`)
        .join(",")
    );

    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  return (
    <button
      onClick={exportToCSV}
      className="flex items-center gap-2 px-4 py-2 text-white transition bg-green-600 rounded-lg hover:bg-green-700"
    >
      <FaFileCsv />
      Export CSV
    </button>
  );
};

export default ExportCSV;
