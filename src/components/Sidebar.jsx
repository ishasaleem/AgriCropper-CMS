import { NavLink } from "react-router-dom";

export default function Sidebar({ role, darkMode }) {
  const links = {
    admin: [
      { name: "Dashboard", path: "/admin" },
      { name: "Users", path: "/admin/users" },
      { name: "Crops", path: "/admin/add-crop" },
      { name: "Orders", path: "/admin/orders" },
      { name: "Reports", path: "/admin/reports" },
    ],
    farmer: [
      { name: "Dashboard", path: "/farmer" },
      { name: "My Crops", path: "/farmer/crops" },
      { name: "Orders", path: "/farmer/orders" },
      { name: "Reports", path: "/farmer/reports" },
      { name: "Settings", path: "/farmer/settings" },
    ],
    broker: [
      { name: "Dashboard", path: "/broker" },
      { name: "Listings", path: "/broker/listings" },
    ],
    client: [
      { name: "Dashboard", path: "/client" },
      { name: "Crops", path: "/client/crops" },
    ],
  };

  return (
    <div
      className={`flex flex-col w-60 p-4 shadow-lg ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"
      } min-h-full`}
    >
      <nav className="flex flex-col space-y-3">
        {links[role]?.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded hover:bg-green-100 dark:hover:bg-green-800 transition ${
                isActive ? "bg-green-200 dark:bg-green-700 font-semibold" : ""
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
