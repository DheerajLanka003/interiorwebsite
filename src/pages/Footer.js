import React, { useState } from "react";
import { sendSubscribeRequest } from "../utils/api";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import  config  from "../config/config.json";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const {
    newsletterHeading,
    footerAddress: { brand, address, phone },
    copyright: {
      year,
      brand: copyrightBrand,
      by: { name: designerName, url: designerUrl },
    },
    links,
  } = config?.footerPage;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await sendSubscribeRequest(email);
      if (response.success) {
        setStatus("success");
        setEmail("");
        toast.success(response.message || "Subscribed successfully!");
      } else {
        toast.error(response.message || "Subscription failed. Please try again.");
      }
    } catch (error) {
      setStatus("error");
      if (error.response?.data?.error === "Email is already subscribed.") {
        toast.error("This email is already subscribed.");
      } else {
        toast.error("Subscription failed. Try again.");
      }
      setEmail("");
    }
  };

  return (
    <footer className="text-white py-6 px-4 bg-[#061233] border-t-2 border-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl mb-4 pb-4">{newsletterHeading}</h2>
        <div className="grid gap-8 md:grid-cols-4">
          {/* Newsletter */}
          <div className="md:col-span-1">
            <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
              <label htmlFor="email" className="text-lg text-white">
                Email*
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="p-2 border border-white bg-transparent text-white placeholder-white w-full"
              />
              <button
                type="submit"
                className="w-32 text-white py-2 border-2 border-white hover:bg-white hover:text-black transition"
              >
                Subscribe
              </button>
              {status === "success" && (
                <p className="text-green-400">Subscribed successfully!</p>
              )}
            </form>
          </div>

          {/* Links */}
          <div className="md:col-span-3 grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:ml-10">
            {links.map(({ title, items }, idx) => (
              <div key={idx}>
                <h3 className="mb-2 font-bold">{title}</h3>
                <ul className="space-y-1 text-sm">
                  {items.map(({ label, path }, i) => (
                    <li key={i}>
                      <Link to={path}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Address */}
        <div className="mt-10 text-center md:text-left space-y-1">
          <p className="text-lg">{brand}</p>
          <p>{address}</p>
          <p>{phone}</p>
        </div>

        {/* Footer Bottom */}
        <div className="text-center text-md pt-6 border-t-2 border-white mt-6">
          © {year} <span className="font-semibold">{copyrightBrand}</span>. All
          Rights Reserved. Designed by{" "}
          <a
            href={designerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 font-semibold"
          >
            {designerName}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
