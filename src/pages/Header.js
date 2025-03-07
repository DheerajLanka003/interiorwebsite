import { useState } from "react";
import { MdKeyboardArrowDown, MdMenu, MdClose } from "react-icons/md";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Header = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleDropdownToggle = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  const dropdownItems = {
    about: ["About Us", "Our Team", "Our Mission"],
    portfolio: ["Web Design", "Graphic Design", "Photography"],
    collab: ["Partnerships", "Collaborations", "Join Us"],
    market: ["Products", "Services", "Pricing"],
  };
  return (
    <div className=" top-0 left-0 z-50 bg-transparent">
      {/* Header Content */}
      <div className="max-w-7xl mx-auto">
        <div className="h-[64px] flex items-center justify-center px-4 relative ">
          {/* Left Navigation */}
          <nav className="flex space-x-10 mr-16">
            {["About", "Portfolio", "Collab"].map((item) => (
              <div key={item} className="relative">
                <button
                  onClick={() => handleDropdownToggle(item.toLowerCase())}
                  className="text-white font-semibold text-[14px] leading-[14px] tracking-wide flex items-center focus:ring-1 focus:ring-white focus:outline-none p-2 rounded-md"
                >
                  {item}{" "}
                  <MdKeyboardArrowDown
                    className={`ml-1 text-white transition-transform duration-300 ${
                      openDropdown === item.toLowerCase() ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openDropdown === item.toLowerCase() && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 transform origin-top transition-all duration-300 ease-in-out">
                    {dropdownItems[item.toLowerCase()].map((dropdownItem) => (
                      <a
                        key={dropdownItem}
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                      >
                        {dropdownItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Logo */}
          <img
            src="/logo.png"
            alt="Logo"
            style={{ width: 80, height: 60, mb: 8 }}
          />

          {/* Right Navigation */}
          <nav className="flex space-x-10 ml-16">
            <div className="relative mt-2">
              <button
                onClick={() => handleDropdownToggle("market")}
                className="text-white font-semibold text-[14px] leading-[14px] tracking-wide flex items-center focus:ring-1 focus:ring-white focus:outline-none p-2 rounded-md"
              >
                Market{" "}
                <MdKeyboardArrowDown
                  className={`ml-1 text-white transition-transform duration-300 ${
                    openDropdown === "market" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "market" && (
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 origin-top transition-all duration-300 ease-in-out">
                  {dropdownItems.market.map((dropdownItem) => (
                    <a
                      key={dropdownItem}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                    >
                      {dropdownItem}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="flex rounded-md p-2">
              <a
                href="#"
                className="text-white font-semibold text-[14px] leading-[14px] tracking-wide focus:ring-1 focus:ring-white focus:outline-none p-2 rounded-md"
              >
                Blogs
              </a>
            </div>
            <div className="flex rounded-md p-2">
              <a
                href="#"
                className="text-white font-semibold text-[14px] leading-[14px] tracking-wide focus:ring-1 focus:ring-white focus:outline-none p-2 rounded-md"
              >
                Contact
              </a>
            </div>
          </nav>
        </div>

        {/* Separator Line */}
        <div className=" h-[0.5px] bg-white mx-auto opacity-50"></div>

        {/* Social Media Icons */}
        <div className="mt-3 flex items-center gap-3">
          <a href="#" aria-label="Facebook">
            <FaFacebook className="text-white hover:text-blue-600 transition-colors duration-300" />
          </a>
          <a href="#" aria-label="Instagram">
            <FaInstagram className="text-white hover:text-pink-600 transition-colors duration-300" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
