import React from "react";
import { motion } from "framer-motion";

const BlogStoriesSection = () => {
  return (
    <section className="bg-[#061233] py-32 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="text-white text-4xl font-semibold mb-6 tracking-wide font-Josefin">
          The Blog Lounge is Under Construction
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          Stay tuned for exclusive tips, space makeovers, and design secrets —
          <br className="hidden md:block" />
          straight from our creative desk.
        </p>
      </motion.div>
    </section>
  );
};

export default BlogStoriesSection;
