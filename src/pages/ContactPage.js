import React, { useState } from "react";
import { toast } from "react-toastify";
import { sendContactRequest } from "../utils/api";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      await sendContactRequest(formData);
      toast.success("Message sent successfully!");
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        message: "",
      });
      toast.error(error.message || "Failed to send message.");
    }
  };

  return (
    <div className="bg-[#020B23] text-white min-h-screen px-4 py-28">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[44px] font-bold font-Josefin Sans text-center mb-6 mt-1">
          GET IN TOUCH
        </h2>
        <p className="text-start mb-12 max-w-2xl font-Josefin Sans font-sm mt-8 mx-auto">
          I'm a paragraph. Click here to add your own text and edit me. It's
          easy. Just click "Edit Text" or double click me to add your own
          content and make changes to the font.
        </p>

        <div className="grid md:grid-cols-2 gap-0 border border-gray-500 rounded overflow-hidden bg-[#1c2233]">
          {/* Left Side */}
          <div className="bg-gray-500 text-white p-8">
            <h3 className="text-xl font-semibold mb-4 mt-12">
              Customer Service
            </h3>
            <p className="mb-4">
              I'm a paragraph. Click here to add your own text and edit me. It's
              easy. Just click “Edit Text” or double click me to add your own
              content and make changes to the font. I'm a great place for you to
              tell a story and let your users know a little more about you.
            </p>
            <p className="font-semibold mt-10">
              Tel: <span className="font-Josefin Sans">+91 89 776 69976</span>
            </p>
            <p className="font-semibold">
              Email:{" "}
              <span className="font-Josefin Sans">
                setspace.interiordesign@gmail.com
              </span>
            </p>
          </div>

          {/* Right Side - Form */}
          <form
            onSubmit={handleSubmit}
            className="p-8 space-y-4 text-white font-Josefin Sans"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm">First Name*</label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm">Last Name*</label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm">E-mail*</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-sm">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm">
                Type Your Message here
              </label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-300 text-black font-semibold py-2 rounded hover:bg-gray-400 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
