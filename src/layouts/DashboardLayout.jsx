import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Notifications from "../components/Notifications";
import Footer from "../components/Footer";

export default function DashboardLayout({ role, user }) {
  const [darkMode, setDarkMode] = useState(false);
  const [notification, setNotification] = useState(null); // { message: "", type: "success" }

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // function to show notification from any page
  const showNotification = (message, type = "success", duration = 3000) => {
    setNotification({ message, type, duration });
  };

  return (
    <div className={`${darkMode ? "dark" : ""} min-h-screen flex flex-col`}>
      <Header user={user} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <div className="flex flex-1 bg-gray-100 dark:bg-gray-900">
        <Sidebar role={role} darkMode={darkMode} />

        <main className="flex-1 p-6 overflow-auto">
          {/* Notifications */}
          {notification && (
            <Notifications
              message={notification.message}
              type={notification.type}
              duration={notification.duration}
            />
          )}

          {/* Render page content */}
          <Outlet context={{ showNotification }} />
        </main>
      </div>

      <Footer />
    </div>
  );
}

