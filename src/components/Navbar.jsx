import { useState } from 'react';
import { NavLink } from "react-router-dom";
import { FaUserCircle, FaBars, FaTimes, FaCompass, FaSuitcase, FaTag } from "react-icons/fa";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Explore", icon: FaCompass },
    { to: "/my-trips", label: "My Trips", icon: FaSuitcase },
    { to: "/deals", label: "Deals", icon: FaTag },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinkClasses = (isActive) =>
    `block px-4 py-2 text-lg font-medium transition-colors ${
      isActive ? "text-blue-950" : "text-gray-600 hover:text-blue-950"
    }`;

  return (
    <nav className="bg-white shadow-sm w-full fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-4 lg:space-x-8">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 text-base lg:text-lg font-medium transition-colors ${
                    isActive ? "text-blue-950" : "text-gray-600 hover:text-blue-950"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className="text-gray-600 hover:text-blue-950 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <FaTimes className="h-6 w-6" />
            ) : (
              <FaBars className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Profile */}
        <div className="hidden md:block">
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `text-gray-600 hover:text-blue-950 transition-colors ${
                isActive ? "text-blue-950" : ""
              }`
            }
          >
            <FaUserCircle size={28} />
          </NavLink>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={toggleMenu}
                className={({ isActive }) => `flex items-center gap-2 ${navLinkClasses(isActive)}`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
          <NavLink
            to="/profile"
            onClick={toggleMenu}
            className={({ isActive }) =>
              `flex items-center px-4 py-2 text-lg font-medium transition-colors ${
                isActive ? "text-blue-950" : "text-gray-600 hover:text-blue-950"
              }`
            }
          >
            <FaUserCircle className="mr-2" size={20} />
            Profile
          </NavLink>
        </div>
      )}
    </nav>
  );
}
