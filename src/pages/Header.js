import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { MdMenu, MdClose } from "react-icons/md";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const leftLinks = [
    { label: "About", href: "/about-us" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Collab", href: "/collab" },
  ];

  const rightLinks = [
    { label: "Market", href: "/market" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ];

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-semibold p-2 
     ${
       isActive
         ? "text-[#020B23] after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[3px] after:bg-[#020B23] after:rounded-full"
         : "text-white hover:text-[#020B23]"
     }
     transition`;

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 flex flex-col">
        {/* Top Row */}
        <div className="h-16 flex items-center justify-between w-full relative">
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white text-2xl"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <MdClose /> : <MdMenu />}
            </button>
          </div>

          {/* Left nav (desktop) */}
          <nav className="hidden lg:flex space-x-6">
            {leftLinks.map(({ label, href }) => (
              <NavLink key={label} to={href} className={navLinkClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Logo */}
          <div className="flex justify-center flex-1 lg:static absolute left-1/2 transform -translate-x-1/2 lg:translate-x-0 lg:left-0">
            <Link to="/">
              <img src="/logo.png" alt="Logo" className="w-20 h-16" />
            </Link>
          </div>

          {/* Right nav (desktop) */}
          <nav className="hidden lg:flex space-x-6 items-center">
            {rightLinks.map(({ label, href }) => (
              <NavLink key={label} to={href} className={navLinkClass}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden flex flex-col space-y-3 py-4 px-4 rounded-md">
            {[...leftLinks, ...rightLinks].map(({ label, href }) => (
              <NavLink
                key={label}
                to={href}
                className={navLinkClass}
                onClick={() => setMobileMenuOpen(false)} // close on click
              >
                {label}
              </NavLink>
            ))}
          </div>
        )}

        {/* Separator Line */}
        <div className="h-[0.5px] bg-white opacity-50 w-full mt-1"></div>

        {/* Social Icons */}
        <div className="mt-3 flex gap-4">
          <a
            href="https://www.instagram.com/setspace_in"
            aria-label="Instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="text-white hover:text-pink-600 text-lg" />
          </a>
          <a
            href="https://www.youtube.com/@setspace_in"
            aria-label="YouTube"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube className="text-white hover:text-red-600 text-lg" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
