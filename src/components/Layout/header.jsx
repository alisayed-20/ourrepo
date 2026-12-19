import { NavLink } from "react-router";
import useAuth from "../../context/useauth";

function Header() {
  const {loggeduser}=  useAuth()
  return (
    <header className="w-full bg-gradient-to-r from-[#D97757] via-[#C15F3C] to-[#3D3929] px-8 py-5 shadow-lg">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <h1 className="text-2xl font-extrabold text-white tracking-wider">
           Learnify
        </h1>

        <div className="flex items-center gap-4">

           <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-[#F5F4ED] text-[#C15F3C]"
                  : "bg-[#E8E6DC]/30 text-[#F5F4ED] hover:bg-[#E8E6DC]/50"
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
                  ? "bg-[#F5F4ED] text-[#C15F3C]"
                  : "bg-[#E8E6DC]/30 text-[#F5F4ED] hover:bg-[#E8E6DC]/50"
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
                  ? "bg-[#F5F4ED] text-[#C15F3C]"
                  : "bg-[#E8E6DC]/30 text-[#F5F4ED] hover:bg-[#E8E6DC]/50"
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
                  ? "bg-[#F5F4ED] text-[#C15F3C]"
                  : "bg-[#E8E6DC]/30 text-[#F5F4ED] hover:bg-[#E8E6DC]/50"
              }`
            }
          >
            Users
          </NavLink>

          {loggeduser ? (
  <span className="flex items-center gap-2 rounded-full bg-[#F5F4ED] px-5 py-2.5 font-bold text-[#3D3929] shadow-md">
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D97757] text-sm font-extrabold uppercase text-white">
      {loggeduser.firstname?.charAt(0)}
    </span>
    Welcome, <span className="text-[#C15F3C]">{loggeduser.firstname}</span>
  </span>
) : (
        <>
         <NavLink
            to="/login"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-[#F5F4ED] text-[#C15F3C]"
                  : "bg-[#E8E6DC]/30 text-[#F5F4ED] hover:bg-[#E8E6DC]/50"
              }`
            }
          >
            Login
          </NavLink>

            <NavLink
            to="/register"
            className={({ isActive }) =>
              `rounded-full px-7 py-3 font-bold shadow-md transition-all duration-300 ${
                isActive
                  ? "bg-[#F5F4ED] text-[#C15F3C]"
                  : "bg-[#E8E6DC]/30 text-[#F5F4ED] hover:bg-[#E8E6DC]/50"
              }`
            }
          >
            register 
          </NavLink>
          
        </>
          )
          
          
          }
         
           
        </div>
      </nav>
    </header>
  );
}

export default Header;