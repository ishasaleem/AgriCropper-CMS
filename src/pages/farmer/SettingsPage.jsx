import { useState } from "react";

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "Farmer User",
    email: "farmer@example.com",
    location: "Lahore",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Profile saved! (simulate API call here)");
  };

  return (
    <div className="space-y-6">
      <h1 className="mb-8 text-3xl font-bold text-green-700">Settings</h1>

      <div className="max-w-lg p-8 mx-auto shadow-md bg-green-50 dark:bg-gray-700 rounded-xl">
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="w-full p-3 text-gray-700 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            className="w-full p-3 text-gray-700 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
            Location
          </label>
          <input
            type="text"
            name="location"
            value={profile.location}
            onChange={handleChange}
            className="w-full p-3 text-gray-700 bg-white border border-gray-300 rounded-lg dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
          />
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-3 font-semibold text-white transition bg-green-600 rounded-lg shadow-lg hover:bg-green-700"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
