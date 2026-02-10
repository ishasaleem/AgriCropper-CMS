export default function Navbar({ user, darkMode, toggleDarkMode }) {
  return (
    <div className="w-full h-16 bg-white dark:bg-gray-800 shadow flex items-center justify-between px-6">
      <div className="text-xl font-bold text-green-700 dark:text-green-400"></div>
      <div className="flex items-center space-x-4">
        <span className="text-gray-700 dark:text-gray-300">Hello, {user}</span>
        <button
          onClick={toggleDarkMode}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-1 px-3 rounded"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <button className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded">
          Logout
        </button>
      </div>
    </div>
  );
}
