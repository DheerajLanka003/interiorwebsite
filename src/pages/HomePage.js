import React from "react";
import HeroSection from "../components/HeroSection";
import BrandsLandingSection from "../components/BrandsLandingSection";
import ImageGrid from "../components/ImageGrid";
import config from "../config/config.json";
import OurServices from "../components/OurServices";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const HomePage = () => {
  const {
    heroSection,
    ourServices,
    brandData,
    galleryData,
  } = config.homePage;

  return (
    <section className="flex bg-[#061233] overflow-hidden relative flex-col items-center font-semibold max-md:pb-24">
      <HeroSection heroSection={heroSection} />
      <OurServices services={ourServices} />
      <motion.div
        className="w-full"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
      >
        <BrandsLandingSection brandData={brandData} />
      </motion.div>

      <motion.div
        className="w-full"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
      >
        <ImageGrid galleryData={galleryData} />
      </motion.div>
    </section>
  );
};

export default HomePage;
