import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const leftDesktopRef = useRef(null);
  const rightDesktopRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        leftDesktopRef.current &&
        !leftDesktopRef.current.contains(event.target) &&
        rightDesktopRef.current &&
        !rightDesktopRef.current.contains(event.target) &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (label) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const closeMenu = () => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="bg-black text-white px-6 py-4 fixed top-0 w-full z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between md:justify-evenly">
          {/* Left - Desktop */}
          <div
            className="hidden md:flex gap-24 text-sm font-bold"
            ref={leftDesktopRef}
          >
            <CustomNavLink to="/about-us">About</CustomNavLink>
            <CustomNavLink to="/portfolio">Portfolio</CustomNavLink>
            <CustomNavLink to="/collab">Collab</CustomNavLink>
          </div>

          {/* Logo */}
          <div className="flex justify-center">
            <Link to="/">
              <img src="/logo.svg" alt="Logo" className="h-12 cursor-pointer" />
            </Link>
          </div>

          {/* Right - Desktop */}
          <div
            className="hidden md:flex gap-24 text-sm font-bold"
            ref={rightDesktopRef}
          >
            <Dropdown
              label="Market"
              to="/market"
              options={[
                { label: "Mechanisms", to: "/mechanism" },
                { label: "Decors", to: "/decor" },
                { label: "Planting", to: "/planting" },
                { label: "Custom Cabinetry", to: "/market#specialties" },
              ]}
              isOpen={openDropdown === "market"}
              toggle={() => toggleDropdown("market")}
              setOpenDropdown={setOpenDropdown}
            />
            <CustomNavLink to="/blogs">Blogs</CustomNavLink>
            <CustomNavLink to="/contact">Contact</CustomNavLink>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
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

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-1/2 h-full bg-black text-white z-50 transform transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        ref={mobileMenuRef}
      >
        <div className="p-6 pt-20 flex flex-col gap-4 text-lg font-semibold">
          <button className="self-end mb-4" onClick={closeMenu}>
            ✕
          </button>

          <CustomNavLink to="/about-us" onClick={closeMenu}>
            About
          </CustomNavLink>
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
              { label: "Mechanisms", to: "/mechanism" },
              { label: "Decors", to: "/decor" },
              { label: "Planting", to: "/planting" },
              { label: "Custom Cabinetry", to: "/market#specialties" },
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

const Dropdown = ({
  label,
  to = "#",
  options,
  isOpen,
  toggle,
  setOpenDropdown,
}) => (
  <div className="relative cursor-pointer group">
    <div className="flex items-center gap-1">
      <NavLink
        to={to}
        className={({ isActive }) =>
          `flex items-center gap-1 transition-colors duration-300 ${
            isActive
              ? "text-yellow-400 font-semibold"
              : "text-white hover:text-yellow-300"
          }`
        }
        onClick={() => setOpenDropdown(null)}
      >
        {label}
      </NavLink>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggle();
        }}
        className="focus:outline-none"
      >
        <svg
          className={`w-4 h-4 transition-transform duration-300 stroke-white ${
            isOpen ? "rotate-180 text-yellow-300" : ""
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
      </button>
    </div>

    {isOpen && (
      <div className="absolute left-0 mt-3 w-52 bg-white text-black rounded-xl shadow-lg z-50 transition-all duration-300">
        {options.map((option, index) => (
          <NavLink
            key={index}
            to={option.to}
            className={({ isActive }) =>
              `block px-5 py-3 text-sm transition duration-200 ${
                isActive
                  ? "bg-yellow-100 text-yellow-600 font-medium"
                  : "hover:bg-yellow-50 hover:text-yellow-600"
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

const MobileDropdown = ({ label, to, options, isOpen, toggle, closeMenu }) => (
  <div className="w-full">
    <div className="flex items-center justify-between">
      <NavLink to={to} className="text-lg font-semibold">
        {label}
      </NavLink>
      <button onClick={toggle} className="text-2xl font-bold">
        {isOpen ? "−" : "+"}
      </button>
    </div>
    {isOpen && (
      <div className="pl-4 mt-2 space-y-2">
        {options.map((option, i) => (
          <CustomNavLink key={i} to={option.to} onClick={closeMenu}>
            {option.label}
          </CustomNavLink>
        ))}
      </div>
    )}
  </div>
);

const CustomNavLink = ({
  to,
  children,
  className = "",
  activeClassName = "text-[#E0CD95] font-semibold",
  onClick = () => {},
}) => (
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

export default Navbar;
