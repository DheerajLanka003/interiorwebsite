import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleDropdownToggle = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const dropdownItems = {
    about: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Team", href: "/our-team" },
      { label: "Our Mission", href: "/our-mission" },
    ],
    collab: [
      { label: "Partnerships", href: "/collab/partnerships" },
      { label: "Collaborations", href: "/collab/collaborations" },
      { label: "Join Us", href: "/collab/join-us" },
    ],
    market: [
      { label: "Mechanisms", href: "/market/mechanisms" },
      { label: "Services", href: "/market/services" },
      { label: "Pricing", href: "/market/pricing" },
    ],
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#030c26]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-[150px] py-4">
        <div className="flex items-center justify-between">
          {/* Left Navigation */}
          <nav className="flex space-x-6">
            {["About", "Collab"].map((item) => (
              <div key={item} className="relative">
                <button
                  onClick={() => handleDropdownToggle(item.toLowerCase())}
                  className="text-white font-semibold text-sm flex items-center focus:outline-none"
                >
                  {item}
                  <MdKeyboardArrowDown
                    className={`ml-1 transition-transform duration-300 ${
                      openDropdown === item.toLowerCase() ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openDropdown === item.toLowerCase() && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                    {dropdownItems[item.toLowerCase()].map(({ label, href }) => (
                      <Link
                        key={label}
                        to={href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Portfolio (Single Link) */}
            <Link to="/portfolio" className="text-white font-semibold text-sm">
              Portfolio
            </Link>
          </nav>

          {/* Center Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img src="/logo.png" alt="Logo" className="w-20 h-16 object-contain" />
            </Link>
          </div>

          {/* Right Navigation */}
          <nav className="flex items-center space-x-6">
            {/* Market Dropdown */}
            <div className="relative">
              <button
                onClick={() => handleDropdownToggle("market")}
                className="text-white font-semibold text-sm flex items-center focus:outline-none"
              >
                Market
                <MdKeyboardArrowDown
                  className={`ml-1 transition-transform duration-300 ${
                    openDropdown === "market" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "market" && (
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                  {dropdownItems.market.map(({ label, href }) => (
                    <Link
                      key={label}
                      to={href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Static Links */}
            <Link to="/blogs" className="text-white font-semibold text-sm">
              Blog
            </Link>
            <Link to="/contact" className="text-white font-semibold text-sm">
              Contact
            </Link>
          </nav>
        </div>

        {/* Separator */}
        <div className="h-px bg-white opacity-30 mt-4" />

        {/* Social Icons */}
        <div className="flex gap-4 mt-2">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebook className="text-white hover:text-blue-600 transition-colors duration-300" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram className="text-white hover:text-pink-600 transition-colors duration-300" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
