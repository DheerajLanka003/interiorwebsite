import React from "react";
import { Link } from "react-router-dom";
import FeatureCard from "./FeatureCard";
import { motion } from "framer-motion";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const FeaturesSection = ({ section }) => {
  if (!section) return null;

  const { introText, features } = section;

  return (
    <motion.section
      className="max-w-7xl mx-auto mt-6 px-4 sm:px-6 lg:px-8 py-24 text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
    >
      {introText && (
        <p className="mb-10 text-center max-w-4xl mx-auto text-base sm:text-lg md:text-[16px] leading-relaxed px-2">
          {introText}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {features.map((item, idx) => (
          <motion.div
            key={idx}
            variants={fadeInUp}
            transition={{ delay: idx * 0.15 }}
            whileInView="visible"
            initial="hidden"
            viewport={{ once: true }}
          >
            <Link to={item.link} className="w-full block">
              <FeatureCard {...item} />
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default FeaturesSection;
