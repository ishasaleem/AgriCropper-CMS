import { useState } from "react";
import { Bell, User, LogOut, Settings, Sun, Moon, X } from "lucide-react";
import logo from "../images/logoo.png";
import farm from "../images/farm.webp";

export default function Header({ user, darkMode, toggleDarkMode }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Sample notifications
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New crop added", type: "success" },
    { id: 2, message: "Order #23 placed", type: "info" },
    { id: 3, message: "Revenue reached PKR 250,000", type: "success" },
  ]);

  const [profileData, setProfileData] = useState(() => {
    return JSON.parse(localStorage.getItem("profile")) || {
      name: user,
      email: "user@example.com",
    };
  });

  const [formData, setFormData] = useState({ ...profileData });

  const handleLogout = () => {
    localStorage.removeItem("profile");
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const handleProfileSave = () => {
    setProfileData(formData);
    localStorage.setItem("profile", JSON.stringify(formData));
    setEditProfileOpen(false);
    alert("Profile updated!");
  };

  const handleClearNotifications = () => setNotifications([]);

  return (
    <header className="relative w-full h-20 shadow-lg">
      <img
        src={farm}
        alt="Farm BG"
        className="absolute inset-0 object-cover w-full h-full"
      />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

      <div className="relative z-10 flex items-center justify-between h-full px-8">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Logo" className="w-12" />
          <span className="text-2xl font-bold tracking-wide text-white">
            AgriCropper
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-1 transition rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Notification bell */}
          <div className="relative">
            <Bell
              className="text-white transition cursor-pointer hover:text-green-400"
              size={20}
              onClick={() => setNotifOpen(!notifOpen)}
            />
            {notifOpen && (
              <div className="absolute right-0 z-30 mt-2 overflow-hidden bg-white shadow-xl w-72 dark:bg-gray-700 rounded-xl">
                <div className="flex items-center justify-between px-4 py-2 border-b dark:border-gray-600">
                  <span className="font-semibold text-gray-700 dark:text-white">
                    Notifications
                  </span>
                  <button
                    onClick={handleClearNotifications}
                    className="text-sm text-red-500 hover:underline"
                  >
                    Clear All
                  </button>
                </div>
                <div className="overflow-y-auto max-h-60">
                  {notifications.length === 0 && (
                    <p className="p-4 text-gray-500 dark:text-gray-300">
                      No notifications
                    </p>
                  )}
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="px-4 py-3 border-b cursor-pointer last:border-b-0 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600"
                      onClick={() => alert(`Notification clicked: ${notif.message}`)}
                    >
                      <p className="text-sm text-gray-700 dark:text-white">
                        {notif.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile dropdown */}
          <div className="relative">
            <User
              className="text-white transition cursor-pointer hover:text-green-400"
              size={20}
              onClick={() => setProfileOpen(!profileOpen)}
            />
            {profileOpen && (
              <div className="absolute right-0 z-30 mt-2 overflow-hidden text-gray-800 bg-white shadow-xl w-60 rounded-xl dark:bg-gray-700 dark:text-white">
                <button
                  onClick={() => setProfileOpen(false)}
                  className="absolute p-1 text-gray-500 top-2 right-2 hover:text-red-500"
                >
                  <X size={16} />
                </button>

                <div className="px-5 py-4 border-b dark:border-gray-600">
                  <p className="font-semibold">{profileData.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    {profileData.email}
                  </p>
                </div>

                <button
                  onClick={() => setEditProfileOpen(true)}
                  className="flex items-center w-full gap-2 px-5 py-3 text-left hover:bg-green-50 dark:hover:bg-green-900"
                >
                  <Settings size={16} /> Profile Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full gap-2 px-5 py-3 text-left hover:bg-red-50 dark:hover:bg-red-900"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>

          <span className="hidden ml-2 text-white sm:inline">Hello, {user}</span>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative p-6 bg-white shadow-lg dark:bg-gray-800 rounded-xl w-96">
            <button
              className="absolute p-1 text-gray-500 top-3 right-3 hover:text-red-500"
              onClick={() => setEditProfileOpen(false)}
            >
              <X size={18} />
            </button>

            <h2 className="mb-4 text-lg font-semibold text-gray-700 dark:text-white">
              Edit Profile
            </h2>

            <div className="flex flex-col gap-3">
              <label className="text-sm text-gray-600 dark:text-gray-300">
                Name
                <input
                  type="text"
                  className="w-full px-3 py-2 mt-1 border rounded dark:bg-gray-700 dark:text-white"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </label>
              <label className="text-sm text-gray-600 dark:text-gray-300">
                Email
                <input
                  type="email"
                  className="w-full px-3 py-2 mt-1 border rounded dark:bg-gray-700 dark:text-white"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </label>
            </div>

            <button
              onClick={handleProfileSave}
              className="w-full px-4 py-2 mt-4 font-semibold text-white bg-green-600 rounded hover:bg-green-700"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
