import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
 
const NotFound = () => {
  return (
    <section className="min-h-screen bg-[#061233] text-white font-inter flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-2xl w-full"
      >
        {/* Optional Brand Illustration */}
        <motion.img
          src="/carpentt.webp" // Replace with your own SVG or illustration
          alt="Interior Space"
          className="mx-auto w-64 md:w-80 mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        />
 
        {/* Main 404 Message */}
        <motion.h1
          className="text-6xl md:text-8xl font-bold tracking-wide text-white mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          404
        </motion.h1>
 
        <motion.h2
          className="text-2xl md:text-3xl font-semibold text-gray-200 mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          This space hasn’t been designed yet.
        </motion.h2>
 
        <motion.p
          className="text-gray-400 mb-8 px-2 sm:px-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          You’ve reached a part of our website that’s still under renovation. Let’s guide you back to comfort.
        </motion.p>
 
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <Link
            to="/"
            className="inline-block bg-white text-[#0D0F1C] px-6 py-2 rounded-full font-semibold shadow-md hover:bg-gray-200 transition duration-300"
          >
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};
 
export default NotFound;