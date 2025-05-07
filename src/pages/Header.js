import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaFacebook, FaInstagram } from "react-icons/fa";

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
    portfolio: [
      { label: "Web Design", href: "/portfolio/web-design" },
      { label: "Graphic Design", href: "/portfolio/graphic-design" },
      { label: "Photography", href: "/portfolio/photography" },
    ],
    collab: [
      { label: "Partnerships", href: "/collab/partnerships" },
      { label: "Collaborations", href: "/collab/collaborations" },
      { label: "Join Us", href: "/collab/join-us" },
    ],
    market: [
      { label: "Products", href: "/market/products" },
      { label: "Services", href: "/market/services" },
      { label: "Pricing", href: "/market/pricing" },
    ],
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 ">
      {/* Header Content */}
      <div className="max-w-7xl mx-auto flex flex-col ">
        <div className="h-[64px] flex items-center  w-full px-[150px]">
          {/* Left Navigation */}
          <nav className="flex space-x-10">
            {["About", "Portfolio", "Collab"].map((item) => (
              <div key={item} className="relative">
                <button
                  onClick={() => handleDropdownToggle(item.toLowerCase())}
                  className="text-white font-semibold text-[14px] leading-[14px] tracking-wide flex items-center focus:ring-1 focus:ring-white focus:outline-none p-2 rounded-md"
                >
                  {item}
                  <MdKeyboardArrowDown
                    className={`ml-1 text-white transition-transform duration-300 ${openDropdown === item.toLowerCase() ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {openDropdown === item.toLowerCase() && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 transition-all duration-300 ease-in-out">
                    {dropdownItems[item.toLowerCase()].map(
                      ({ label, href }) => (
                        <a
                          key={label}
                          href={href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                        >
                          {label}
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Logo Centered */}
          <div className="flex justify-center flex-1">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-20 h-16" // Adjusted for better responsiveness
            />
          </div>

          {/* Right Navigation */}
          <nav className="flex space-x-10 items-center">
            {/* Market Dropdown */}
            <div className="relative">
              <button
                onClick={() => handleDropdownToggle("market")}
                className="text-white font-semibold text-[14px] leading-[14px] tracking-wide flex items-center focus:ring-1 focus:ring-white focus:outline-none p-2 rounded-md"
              >
                Market
                <MdKeyboardArrowDown
                  className={`ml-1 text-white transition-transform duration-300 ${openDropdown === "market" ? "rotate-180" : ""
                    }`}
                />
              </button>

              {openDropdown === "market" && (
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 transition-all duration-300 ease-in-out">
                  {/* Market Page Link */}
                  <a
                    href="/market"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                  >
                    Market Home
                  </a>

                  {/* Dynamic Dropdown Items */}
                  {dropdownItems.market.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Static Links */}
            {[
              { label: "Blogs", href: "/blogs" },
              { label: "Contact", href: "/contact" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-white font-semibold text-[14px] p-2"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Separator Line */}
        <div className="h-[0.5px] bg-white opacity-50 w-full"></div>

        {/* Social Media Icons */}
        <div className="mt-3 flex items-left gap-3">
          <a href="/facebook" aria-label="Facebook">
            <FaFacebook className="text-white hover:text-blue-600 transition-colors duration-300" />
          </a>
          <a href="/instagram" aria-label="Instagram">
            <FaInstagram className="text-white hover:text-pink-600 transition-colors duration-300" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
