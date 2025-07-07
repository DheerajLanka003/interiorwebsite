import React, { useState } from "react";
import { validateContactForm } from "../utils/validate";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { sendContactRequest } from "../utils/api";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate fields
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please fill in all required fields.");
      setSubmitted(false);
      return;
    }

    try {
      setSubmitted(true);

      const response = await sendContactRequest(formData);

      // Show success message
      toast.success(response?.message || "Message sent successfully!");

      // Reset form
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        message: "",
      });

      // Hide submitted flag after delay
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      console.error("Contact Request Error:", error);

      const errorMessage =
        error?.error ||
        error?.message ||
        "Failed to send contact request. Please try again.";

      toast.error(errorMessage);
      setSubmitted(false);
    }
  };

  return (
    <section className="relative bg-white pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Thank You Animation */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full h-full"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <img
                src="/interior-thankyou.jpg" // Replace with your image
                alt="Thank You Interior"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
                <motion.h2
                  className="text-4xl md:text-6xl font-extrabold drop-shadow-lg"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Thank You!
                </motion.h2>
                <motion.p
                  className="mt-4 text-lg md:text-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  We’ll be in touch shortly about your interior dreams.
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 ">
        <div className="flex justify-start">
          <img
            src="/images/contactImages/contactplant.svg"
            alt="Succulents"
            className="w-64  h-96 md:w-full object-contain"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-semibold tracking-widest text-gray-700 uppercase mb-4">
            Get in Touch
          </h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto md:mx-0">
            At Set-Space, we’re committed to delivering exceptional service,
            from the first consultation to the final touch of your design.
            Whether you have a question, need assistance, or want to discuss
            your upcoming project, our team is here to help.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="relative max-w-6xl mx-auto bg-gray-50 rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
        {/* Left Box */}
        <div className="bg-[#061233] text-white p-8 md:w-1/2">
          <h2 className="text-2xl font-semibold mt-6 mb-4">
            {" "}
            Customer Service{" "}
          </h2>
          <p className="text-sm mb-10 mt-2">
            For any inquiries, support, or feedback, feel free to reach out to
            our customer service team. We're here to make your experience with
            us smooth and enjoyable.
          </p>
          <p className="text-sm font-medium mt-4">Phone: 8977669976 </p>
          <p className="text-sm font-medium mt-2">
            Email: setspace.interiordesign@gmail.com{" "}
          </p>
          <p className="text-sm font-medium mt-2">
            Operating Hours: Everyday | 9 AM - 8 PM{" "}
          </p>
        </div>

        {/* Form */}
        <div className="p-8 md:w-1/2 bg-white">
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
              <div className="flex-1">
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="First Name*"
                  className={`p-2 border rounded w-full ${
                    errors.first_name ? "border-red-500" : ""
                  }`}
                />
                {errors.first_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.first_name}
                  </p>
                )}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="Last Name*"
                  className={`p-2 border rounded w-full ${
                    errors.last_name ? "border-red-500" : ""
                  }`}
                />
                {errors.last_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.last_name}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
              <div className="flex-1">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="E-mail*"
                  className={`p-2 border rounded w-full ${
                    errors.email ? "border-red-500" : ""
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>
              <div className="flex-1">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone*"
                  inputMode="numeric"
                  maxLength="10"
                  onKeyDown={(e) => {
                    if (
                      !/[0-9]/.test(e.key) &&
                      ![
                        "Backspace",
                        "Delete",
                        "ArrowLeft",
                        "ArrowRight",
                        "Tab",
                      ].includes(e.key)
                    ) {
                      e.preventDefault();
                    }
                  }}
                  className={`p-2 border rounded w-full ${
                    errors.phone ? "border-red-500" : ""
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Type Your Message here"
              className="w-full p-2 h-32 border rounded resize-none"
            />
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">{errors.message}</p>
            )}

            <button
              type="submit"
              className="bg-[#061233] text-white py-2 px-6 rounded transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
