import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (label) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const closeMenu = () => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <>
      {/* Top Nav */}
      <nav className="bg-black text-white px-6 py-4 fixed top-0 w-full z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between md:justify-evenly">
          {/* Left Menu (Desktop) */}
          <div className="hidden md:flex gap-24 text-sm font-bold">
            <Dropdown
              label="About"
              to="/about-us"
              options={[
                { label: "Space Planning", to: "#space-planning" },
                { label: "Kids Bed Market", to: "#kids-bed–makeover" },
              ]}
            />
            <CustomNavLink to="/portfolio">Portfolio</CustomNavLink>
            <CustomNavLink to="/collab">Collab</CustomNavLink>
          </div>

          {/* Logo */}
          <div className="flex justify-center">
            <Link to="/">
              <img src="/logo.svg" alt="Logo" className="h-12" />
            </Link>
          </div>

          {/* Right Menu (Desktop) */}
          <div className="hidden md:flex gap-24 text-sm font-bold">
            <Dropdown
              label="Market"
              to="/market"
              options={[
                { label: "Mechanisms", to: "/mechanism" },
                { label: "Decors", to: "/decor" },
                { label: "Planting", to: "/planting" },
              ]}
            />
            <CustomNavLink to="/blogs">Blogs</CustomNavLink>
            <CustomNavLink to="/contact">Contact</CustomNavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileOpen(true)}>
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 w-1/2 h-full bg-black text-white z-50 transform transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-4 pt-20 text-lg font-semibold">
          <button className="self-end mb-4" onClick={closeMenu}>
            ✕
          </button>

          <MobileDropdown
            label="About"
            to="/about-us"
            isOpen={openDropdown === "about"}
            toggle={() => toggleDropdown("about")}
            options={[
              { label: "Space Planning", to: "/space-planning" },
              { label: "Kids Bed Market", to: "/kids-bed-market" },
            ]}
            closeMenu={closeMenu}
          />

          <CustomNavLink to="/portfolio" onClick={closeMenu}>
            Portfolio
          </CustomNavLink>

          <CustomNavLink to="/collab" onClick={closeMenu}>
            Collab
          </CustomNavLink>

          <MobileDropdown
            label="Market"
            to="/market"
            isOpen={openDropdown === "market"}
            toggle={() => toggleDropdown("market")}
            options={[
              { label: "Mechanisms", to: "/mechanisms" },
              { label: "Decors", to: "/decors" },
              { label: "Planting", to: "/planting" },
            ]}
            closeMenu={closeMenu}
          />

          <CustomNavLink to="/blogs" onClick={closeMenu}>
            Blogs
          </CustomNavLink>

          <CustomNavLink to="/contact" onClick={closeMenu}>
            Contact
          </CustomNavLink>
        </div>
      </div>
    </>
  );
};

// Desktop Dropdown
const Dropdown = ({ label, to = "#", options }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative cursor-pointer"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <NavLink
        to={to}
        className={({ isActive }) =>
          `flex items-center gap-1 ${
            isActive ? "text-blue-400 font-semibold" : ""
          }`
        }
      >
        <span>{label}</span>
        <svg
          className={`w-3 h-3 transform transition duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </NavLink>

      {isOpen && (
        <div className="absolute left-0 mt-1 w-40 bg-white text-black rounded shadow-md z-50">
          {options.map((option, index) => (
            <NavLink
              key={index}
              to={option.to}
              className={({ isActive }) =>
                `block px-4 py-2 hover:bg-gray-100 ${
                  isActive ? "text-yellow-500 font-medium" : ""
                }`
              }
            >
              {option.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

// Mobile Dropdown
const MobileDropdown = ({ label, to, options, isOpen, toggle, closeMenu }) => {
  return (
    <div>
      <NavLink to={to} className="text-lg font-semibold">
        {label}{" "}
      </NavLink>
      <button
        onClick={toggle}
        className="flex items-center justify-between w-full py-2"
      >
        <span>{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="pl-4 mt-2 space-y-2">
          {options.map((option, i) => (
            <CustomNavLink
              key={i}
              to={option.to}
              onClick={closeMenu}
              className="block"
            >
              {option.label}
            </CustomNavLink>
          ))}
        </div>
      )}
    </div>
  );
};

const CustomNavLink = ({
  to,
  children,
  className = "",
  activeClassName = "text-[#E0CD95] font-semibold",
  onClick = () => {},
}) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `block w-full ${className} ${isActive ? activeClassName : ""}`
      }
    >
      {children}
    </NavLink>
  );
};

export default Navbar;
