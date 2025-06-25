import React, { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { sendSubscribeRequest } from "../utils/api";
import config from "../config/config.json";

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
    setStatus("loading");

    try {
      const response = await sendSubscribeRequest(email);
      console.log("Subscription Response:", response);

      if (response?.success) {
        toast.success(response.message || "Subscribed successfully!");
        setEmail("");
        setStatus("success");
      } else {
        const errorMessage =
          response?.message ||
          response?.data?.message ||
          "Subscription failed. Please try again.";
        toast.error(errorMessage);
        setStatus("error");
      }
    } catch (error) {
      console.error("Subscribe Error:", error);
      const serverMessage = error?.response?.data?.error || error?.message;

      if (serverMessage === "Email is already subscribed.") {
        toast.error("This email is already subscribed.");
      } else {
        toast.error("Something went wrong. Please try again.");
      }

      setStatus("error");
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
        <div className="mt-10 text-center md:text-left space-y-1 flex justify-between items-center flex-col md:flex-row">
          <div>
            <p className="text-lg font-semibold">{brand}</p>
            <p>{address}</p>
            <p>{phone}</p>
          </div>

          {/* Social media links */}
          <div className="flex justify-center md:justify-start space-x-4 mt-4">
            <a
              href="https://facebook.com/yourbrand"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-600"
            >
              <FaFacebookF size={24} />
            </a>
            <a
              href="https://instagram.com/yourbrand"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-pink-500"
            >
              <FaInstagram size={24} />
            </a>

            <a
              href="https://linkedin.com/company/yourbrand"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-700"
            >
              <FaLinkedinIn size={24} />
            </a>
            <a
              href="https://youtube.com/yourbrand"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-red-600"
            >
              <FaYoutube size={24} />
            </a>
          </div>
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
