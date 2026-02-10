/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaUserShield, FaUser } from "react-icons/fa";
import { motion } from "framer-motion";
import ExportCSV from "../../components/ExportCSV";
import Pagination from "../../components/Pagination";

// Dummy data
const dummyUsers = [
  { id: 1, name: "Isha Saleem", email: "isha.saleem@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Ali Raza", email: "ali.raza@example.com", role: "User", status: "Active" },
  { id: 3, name: "Sara Ahmed", email: "sara.ahmed@example.com", role: "User", status: "Inactive" },
  { id: 4, name: "Hassan Khan", email: "hassan.khan@example.com", role: "User", status: "Active" },
  { id: 5, name: "Ayesha Malik", email: "ayesha.malik@example.com", role: "Admin", status: "Active" },
  { id: 6, name: "Bilal Tariq", email: "bilal.tariq@example.com", role: "User", status: "Active" },
  { id: 7, name: "Fatima Noor", email: "fatima.noor@example.com", role: "User", status: "Inactive" },
  { id: 8, name: "Zain Qureshi", email: "zain.qureshi@example.com", role: "User", status: "Active" },
];

export default function ManageUsers() {
  const [users, setUsers] = useState(dummyUsers);
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  // Close modal helper
  const closeModal = () => {
    setEditingUser(null);
    setFormData({ name: "", email: "", role: "User", status: "Active" });
  };

  // Delete user
  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  // Edit user
  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
  };

  // Save edited user
  const handleSave = () => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === editingUser.id ? { ...user, ...formData } : user
      )
    );
    closeModal();
  };

  // Filtered users
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="flex flex-col min-h-screen p-6 bg-gradient-to-b from-green-50 to-green-100">
      <main className="flex flex-col flex-1 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-3 mb-6 md:flex-row md:items-center">
          <h1 className="mb-3 text-3xl font-bold text-green-700 md:mb-0">
            Manage Users
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => setEditingUser("new")}
              className="flex items-center gap-2 px-4 py-2 text-white transition bg-green-600 rounded-lg shadow hover:bg-green-700"
            >
              Add User
            </button>
            <Link
              to="/admin"
              className="flex items-center gap-2 px-4 py-2 text-white transition bg-green-600 rounded-lg shadow hover:bg-green-700"
            >
              Back to Dashboard
            </Link>
            <ExportCSV data={filteredUsers} filename="users_export.csv" />
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search users..."
            className="w-full p-2 border rounded-lg shadow-sm md:w-1/3 focus:outline-none focus:ring-2 focus:ring-green-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Users Table Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex-1 min-h-[400px] flex flex-col">
          <div className="flex-1 overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-green-200 rounded-t-2xl">
                <tr>
                  <th className="px-6 py-3 font-semibold text-left text-green-700">Name</th>
                  <th className="px-6 py-3 font-semibold text-left text-green-700">Email</th>
                  <th className="px-6 py-3 font-semibold text-left text-green-700">Role</th>
                  <th className="px-6 py-3 font-semibold text-left text-green-700">Status</th>
                  <th className="px-6 py-3 font-semibold text-left text-green-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {currentUsers.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index }}
                    className={`hover:bg-green-50 transition rounded-lg ${
                      user.status === "Inactive" ? "opacity-70 italic" : ""
                    }`}
                  >
                    <td className="flex items-center gap-2 px-6 py-3">
                      <FaUser className="text-green-400" /> {user.name}
                    </td>
                    <td className="px-6 py-3">{user.email}</td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        user.role === "Admin" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
                      } flex items-center gap-1`}>
                        {user.role === "Admin" ? <FaUserShield /> : <FaUser />}
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        user.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="flex gap-3 px-6 py-3">
                      <button
                        aria-label="Edit user"
                        onClick={() => handleEdit(user)}
                        className="flex items-center gap-1 px-3 py-1 text-white transition bg-blue-500 rounded-lg shadow hover:bg-blue-600 hover:scale-105"
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        aria-label="Delete user"
                        onClick={() => handleDelete(user.id)}
                        className="flex items-center gap-1 px-3 py-1 text-white transition bg-red-500 rounded-lg shadow hover:bg-red-600 hover:scale-105"
                      >
                        <FaTrash /> Delete
                      </button>
                    </td>
                  </motion.tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-gray-500">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredUsers.length > usersPerPage && (
            <div className="flex justify-center mt-4">
              <Pagination
                totalItems={filteredUsers.length}
                itemsPerPage={usersPerPage}
                currentPage={currentPage}
                onPageChange={paginate}
              />
            </div>
          )}

          {/* Bottom gradient for polished look */}
          <div className="h-12 mt-auto pointer-events-none bg-gradient-to-t from-green-50 to-transparent"></div>
        </div>

        {/* Add/Edit Modal */}
        {editingUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-40">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="w-full max-w-md p-6 bg-white shadow-2xl rounded-2xl"
            >
              <h2 className="mb-6 text-xl font-bold text-center text-green-700">
                {editingUser === "new" ? "Add User" : "Edit User"}
              </h2>

              <label className="block mb-2 font-semibold text-gray-700">Name</label>
              <input
                type="text"
                className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-green-300"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />

              <label className="block mb-2 font-semibold text-gray-700">Email</label>
              <input
                type="email"
                className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-green-300"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />

              <label className="block mb-2 font-semibold text-gray-700">Role</label>
              <select
                className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-green-300"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option>Admin</option>
                <option>User</option>
              </select>

              <label className="block mb-2 font-semibold text-gray-700">Status</label>
              <select
                className="w-full p-2 mb-4 border rounded focus:ring-2 focus:ring-green-300"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <div className="flex justify-end gap-3">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 transition bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (editingUser === "new") {
                      const newUser = { id: Date.now(), ...formData };
                      setUsers([...users, newUser]);
                    } else handleSave();
                    closeModal();
                  }}
                  className="px-4 py-2 text-white transition bg-green-600 rounded-lg hover:bg-green-700"
                >
                  {editingUser === "new" ? "Add User" : "Save"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
