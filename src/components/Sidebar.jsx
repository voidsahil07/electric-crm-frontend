import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass =
    "block px-4 py-2 rounded-lg transition duration-200";

  const activeClass =
    "bg-blue-600 text-white shadow";

  return (
    <div className="w-64 bg-gray-900 text-gray-200 min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8 text-white">
        ⚡ Electric CRM
      </h2>

      <ul className="space-y-3">
        <li>
          <NavLink
            to="/categories"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : "hover:bg-gray-800"}`
            }
          >
            📂 Categories
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/parties"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : "hover:bg-gray-800"}`
            }
          >
            🏢 Parties
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : "hover:bg-gray-800"}`
            }
          >
            👤 Users
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : "hover:bg-gray-800"}`
            }
          >
            🔎 Search Distributors
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
