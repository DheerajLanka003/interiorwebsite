import React, { useState } from "react";
import { sendSubscribeRequest } from "../utils/api";
import { toast } from "react-toastify";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send the subscription request
      const response = await sendSubscribeRequest(email);

      console.log(response, "response");

      // Check if the subscription was successful
      if (response.success) {
        setStatus("success");
        setEmail("");
        toast.success(response.message || "Subscribed successfully!");
      } else {
        // Handle the case where the subscription failed
        toast.error(
          response.message || "Subscription failed. Please try again."
        );
      }
    } catch (error) {
      setStatus("error");

      // Check if error is due to email already being subscribed
      if (
        error.response &&
        error.response.data.error === "Email is already subscribed."
      ) {
        toast.error("This email is already subscribed.");
        setEmail("");
      } else {
        toast.error(
          "Subscription failed.This email is already subscribed. Please try with new email again."
        );
        setEmail("");
      }
    }
  };

  return (
    <footer className="text-white py-6 px-4 bg-[#061233]  border-t-2 border-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl  mb-4 pb-4">Sign Up to Our Newsletter</h2>
        <div className="grid gap-8 md:grid-cols-4">
          {/* Newsletter Section */}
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
                className="w-32 text-white py-2  border-2 border-white hover:bg-white hover:text-black transition"
              >
                Subscribe
              </button>
              {status === "success" && (
                <p className="text-green-400">Subscribed successfully!</p>
              )}
            </form>
          </div>

          {/* Links Section */}
          <div className="md:col-span-3 grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:ml-10">
            {/* Shop Links */}
            <div>
              <h3 className=" mb-2">Shop</h3>
              <ul className="space-y-1">
                <li>Furniture</li>
                <li>Lighting</li>
                <li>Rugs</li>
                <li>New</li>
                <li>Sale</li>
              </ul>
            </div>

            {/* Customer Service Links */}
            <div>
              <h3 className=" mb-2">Customer Service</h3>
              <ul className="space-y-1">
                <li>Shipping & Returns</li>
                <li>Store Policy</li>
                <li>Payment Methods</li>
                <li>FAQ</li>
              </ul>
            </div>

            {/* About & Contact */}
            <div>
              <h3 className=" mb-2">About SetSpace</h3>
              <ul className="space-y-1">
                <li>Our Story</li>
                <li>Brands & Designers</li>
                <li>Stores</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 text-center md:text-left space-y-1">
          <p className=" text-lg">SetSpace</p>
          <p>Flat E4, Floor 2, CMC Enclave, Kondapur, Hyderabad.</p>
          <p>+91 89 776 69976</p>
        </div>
        <div className="text-center text-md pt-6 border-t-2 border-white mt-6">
          © 2025 <span className="font-semibold">Set Space Interior</span>. All
          Rights Reserved. Designed by{" "}
          <a
            href="https://www.glowtechsolutions.in/"
            target="_blank"
            rel="noopener noreferrer"
            className=" hover:text-gray-300 font-semibold"
          >
            Glowtech
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
