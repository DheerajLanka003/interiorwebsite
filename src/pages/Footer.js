import React from "react";

const Footer = () => {
  return (
    <footer className=" text-white  font-600  py-20">
     <div className="max-w-7xl mx-auto">
     <h2 className="text-2xl font-bold mb-4 font-600 pb-4">
        Sign Up to Our Newsletter
      </h2>
      <div className="container mx-auto grid md:grid-cols-4 gap-8">
        {/* Newsletter Section */}
        <div className="md:col-span-1">
          <form className="flex flex-col space-y-3">
            <label htmlFor="email" className=" font-[24px]">
              Email*
            </label>
            <input
              type="email"
              id="email"
              className="p-2 border border-white  text-white w-full"
            />
            <button className=" w-32 text-white py-2 font-bold border-2 border-white">
              Subscribe
            </button>
          </form>
        </div>

        {/* Links Section */}
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8 md:ml-32">
          {/* Shop Links */}
          <div>
            <ul>
              <li>Shop</li>
              <li>Furniture</li>
              <li>Lighting</li>
              <li>Rugs</li>
              <li>New</li>
              <li>Sale</li>
            </ul>
          </div>

          {/* Customer Service Links */}
          <div>
            <ul>
              <li>Customer Service</li>
              <li>Shipping & Returns</li>
              <li>Store Policy</li>
              <li>Payment Methods</li>
              <li>FAQ</li>
            </ul>
          </div>

          {/* About & Contact */}
          <div>
            <ul>
              <li>About SetSpace</li>
              <li>Our Story</li>
              <li>Brands & Designers</li>
              <li>Stores</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10">
        <p className="font-bold">SetSpace</p>
        <p>500 Terry Francine Street, San Francisco, CA 94158</p>
        <p>123-456-7890 / info@my-domain.com</p>
      </div>
     </div>
    </footer>
  );
};

export default Footer;
