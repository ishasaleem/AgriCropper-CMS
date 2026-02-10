import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaCheck, FaTimes } from "react-icons/fa";
import ExportCSV from "../../components/ExportCSV";
import Pagination from "../../components/Pagination";

// Dummy crops data
const dummyCrops = [
  { id: 1, name: "Wheat", category: "Grain", quantity: 100, price: 2000, farmer: "Ali Raza", location: "Lahore", status: "Pending" },
  { id: 2, name: "Tomato", category: "Vegetable", quantity: 50, price: 500, farmer: "Sara Ahmed", location: "Karachi", status: "Approved" },
  { id: 3, name: "Rice", category: "Grain", quantity: 200, price: 4000, farmer: "Hassan Khan", location: "Islamabad", status: "Pending" },
  { id: 4, name: "Apple", category: "Fruit", quantity: 80, price: 3000, farmer: "Ayesha Malik", location: "Peshawar", status: "Pending" },
  { id: 5, name: "Carrot", category: "Vegetable", quantity: 120, price: 800, farmer: "Bilal Tariq", location: "Multan", status: "Rejected" },
];

export default function ManageCrops() {
  const [crops, setCrops] = useState(dummyCrops);
  const [search, setSearch] = useState("");
  const [editingCrop, setEditingCrop] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", category: "", quantity: "", price: "", farmer: "", location: "" });
  const [success, setSuccess] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const cropsPerPage = 5;

  // Save or Add crop
  const handleSave = () => {
    if (!formData.name || !formData.category || !formData.quantity || !formData.price || !formData.farmer || !formData.location) {
      setSuccess("Please fill in all fields!");
      setTimeout(() => setSuccess(""), 3000);
      return;
    }

    if (editingCrop) {
      setCrops(prev => prev.map(c => c.id === editingCrop.id ? { ...c, ...formData } : c));
      setSuccess("Crop updated successfully!");
    } else {
      const newCrop = { id: Date.now(), ...formData, status: "Pending" };
      setCrops(prev => [...prev, newCrop]);
      setSuccess("Crop added successfully!");
    }

    setEditingCrop(null);
    setFormData({ name: "", category: "", quantity: "", price: "", farmer: "", location: "" });
    setShowForm(false);
    setTimeout(() => setSuccess(""), 3000);
  };

  // Edit crop
  const handleEdit = (crop) => {
    setEditingCrop(crop);
    setFormData({ ...crop });
    setShowForm(true);
  };

  // Delete crop
  const handleDelete = (id) => {
    setCrops(prev => prev.filter(c => c.id !== id));
    setSuccess("Crop deleted successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  // Approve / Reject crop
  const handleStatusChange = (id, status) => {
    setCrops(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    setSuccess(`Crop ${status.toLowerCase()} successfully!`);
    setTimeout(() => setSuccess(""), 3000);
  };

  // Filtered crops
  const filteredCrops = crops.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const indexOfLast = currentPage * cropsPerPage;
  const indexOfFirst = indexOfLast - cropsPerPage;
  const currentCrops = filteredCrops.slice(indexOfFirst, indexOfLast);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const getStatusColor = (status) => {
    if (status === "Approved") return "text-green-600";
    if (status === "Rejected") return "text-red-500";
    return "text-yellow-600";
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <main className="flex flex-col items-center flex-1 p-6">
        {success && (
          <div className="fixed z-50 px-4 py-2 text-white bg-green-600 rounded shadow-lg top-5 right-5">
            {success}
          </div>
        )}

        <div className="flex justify-between w-full max-w-6xl mb-4">
          <h1 className="text-3xl font-bold text-green-700">Manage Crops</h1>

          <div className="flex gap-3">
            <button
              onClick={() => { setShowForm(prev => !prev); setEditingCrop(null); setFormData({ name: "", category: "", quantity: "", price: "", farmer: "", location: "" }); }}
              className="px-4 py-2 text-white transition bg-green-600 rounded shadow hover:bg-green-700"
            >
              {showForm ? "Close Form" : "Add New Crop"}
            </button>

            {/* Export CSV */}
            <ExportCSV data={filteredCrops} filename="crops_export.csv" />
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search crops..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md p-2 mb-4 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        {/* Crops Table */}
        <div className="w-full max-w-6xl p-4 mb-6 overflow-x-auto bg-white shadow rounded-2xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-green-200 rounded-t-2xl">
              <tr>
                {["Name","Category","Quantity","Price","Farmer","Location","Status","Actions"].map(head => (
                  <th key={head} className="px-6 py-3 font-semibold text-left text-green-700">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {currentCrops.map((c) => (
                <tr key={c.id} className="transition rounded-lg hover:bg-green-50">
                  <td className="px-6 py-3">{c.name}</td>
                  <td className="px-6 py-3">{c.category}</td>
                  <td className="px-6 py-3">{c.quantity}</td>
                  <td className="px-6 py-3">{c.price}</td>
                  <td className="px-6 py-3">{c.farmer}</td>
                  <td className="px-6 py-3">{c.location}</td>
                  <td className={`py-3 px-6 font-semibold ${getStatusColor(c.status)}`}>{c.status}</td>
                  <td className="flex gap-2 px-6 py-3">
                    <button onClick={() => handleEdit(c)} className="px-2 py-1 text-white bg-blue-500 rounded hover:bg-blue-600"><FaEdit /></button>
                    <button onClick={() => handleDelete(c.id)} className="px-2 py-1 text-white bg-red-500 rounded hover:bg-red-600"><FaTrash /></button>
                    {c.status === "Pending" && (
                      <>
                        <button onClick={() => handleStatusChange(c.id, "Approved")} className="px-2 py-1 text-white bg-green-500 rounded hover:bg-green-600"><FaCheck /></button>
                        <button onClick={() => handleStatusChange(c.id, "Rejected")} className="px-2 py-1 text-white bg-yellow-500 rounded hover:bg-yellow-600"><FaTimes /></button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {filteredCrops.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-6 text-center text-gray-500">No crops found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredCrops.length > cropsPerPage && (
          <div className="mb-6">
            <Pagination
              totalItems={filteredCrops.length}
              itemsPerPage={cropsPerPage}
              currentPage={currentPage}
              onPageChange={paginate}
            />
          </div>
        )}

        {/* Add/Edit Crop Form */}
        {showForm && (
          <div className="w-full max-w-md mt-6 mb-6">
            <h2 className="mb-3 text-xl font-semibold text-green-700">{editingCrop ? "Edit Crop" : "Add Crop"}</h2>
            <div className="flex flex-col gap-3 p-6 bg-white shadow rounded-2xl">
              <input type="text" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="p-2 border rounded" required />
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="p-2 border rounded" required>
                <option value="">Select Category</option>
                <option value="Grain">Grain</option>
                <option value="Vegetable">Vegetable</option>
                <option value="Fruit">Fruit</option>
                <option value="Legume">Legume</option>
                <option value="Herb">Herb</option>
                <option value="Other">Other</option>
              </select>
              <input type="number" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} className="p-2 border rounded" required />
              <input type="number" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="p-2 border rounded" required />
              <input type="text" placeholder="Farmer" value={formData.farmer} onChange={e => setFormData({...formData, farmer: e.target.value})} className="p-2 border rounded" required />
              <input type="text" placeholder="Location" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="p-2 border rounded" required />

              <button onClick={handleSave} className="py-2 text-white transition bg-green-600 rounded hover:bg-green-700">
                {editingCrop ? "Save Changes" : "Add Crop"}
              </button>
            </div>
          </div>
        )}

        {/* Back to Dashboard */}
        <div className="flex justify-end w-full max-w-6xl mb-6">
          <Link to="/admin" className="px-4 py-2 text-white transition bg-green-600 rounded shadow hover:bg-green-700">
            Back to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
