import { NavLink } from "react-router";

function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-blue-500 via-blue-400 to-green-500 px-8 py-5 shadow-lg">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <h1 className="text-2xl font-extrabold text-white tracking-wider">
          My Courses
        </h1>

        <div className="flex items-center gap-4">

           <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-gray-400/30 text-gray-200 hover:bg-gray-400/50"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-gray-400/30 text-gray-200 hover:bg-gray-400/50"
              }`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-gray-400/30 text-gray-200 hover:bg-gray-400/50"
              }`
            }
          >
            Courses
          </NavLink>
        
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-gray-400/30 text-gray-200 hover:bg-gray-400/50"
              }`
            }
          >
            Users
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-gray-400/30 text-gray-200 hover:bg-gray-400/50"
              }`
            }
          >
            Login
          </NavLink>
          
          <NavLink
            to="/weather"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-gray-400/30 text-gray-200 hover:bg-gray-400/50"
              }`
            }
          >
            Weather
          </NavLink>
        
        </div>
      </nav>
    </header>
  );
}

export default Header;
