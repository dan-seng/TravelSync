import { NavLink } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between bg-white shadow-lg rounded-lg px-6 mt-5 mx-2 h-16">
      <div>
        <Logo />
      </div>
      <div className="flex space-x-8">
        <NavLink to="/" 
        className={({ isActive }) =>
            isActive
              ? "text-blue-950 text-xl font-bold mr-5 "
              : "text-gray-500 text-xl font-bold mr-5 hover:text-blue-950"
          }  
        >
          Explore
        </NavLink>
        <NavLink to="/my-trips"
           className={({ isActive }) =>
                isActive
                ? "text-blue-950 text-xl font-bold mr-5 "
                : "text-gray-500 text-xl font-bold mr-5 hover:text-blue-950"
            }>
          My Trips
        </NavLink>
        <NavLink to="/deals"
         className={({ isActive }) =>
            isActive
              ? "text-blue-950 text-xl font-bold mr-5 "
              : "text-gray-500 text-xl font-bold mr-5 hover:text-blue-950"
          }>
          Deals
        </NavLink>
      </div>
      <div className="flex items-center space-x-2 cursor-pointer hover:text-blue-500 transition-colors">
          <NavLink
           to="/profile"
           className={({ isActive }) =>
            isActive
              ? "text-blue-950 text-xl font-bold mr-5 "
              : "text-gray-500 text-xl font-bold mr-5 hover:text-blue-950"
          }
          >
            <FaUserCircle size={28}></FaUserCircle>
          </NavLink>
      </div>
    </div>
  );
}
