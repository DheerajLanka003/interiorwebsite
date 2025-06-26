import React from "react";
import { motion } from "framer-motion";

const fadeSlide = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const InteriorDesign = ({ interiorDesignSection }) => {
  const { title, paragraphs = [], images = [] } = interiorDesignSection || {};

  return (
    <section className="relative text-white md:py-24 py-24 overflow-hidden">
      <motion.h2
        className="text-center text-3xl md:text-4xl font-bold mb-12 z-10 relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeSlide}
      >
        {title}
      </motion.h2>

      {/* Background Overlays */}
      <div className="absolute z-0 hidden md:block w-full">
        <div className="absolute top-0 w-[80vw] md:w-[48vw] h-[250px] md:h-[350px] bg-[#D9D9D96B]" />
        <div className="absolute top-[300px] right-0 w-[80vw] md:w-[48vw] h-[250px] md:h-[350px] bg-[#D9D9D96B]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        {/* Section 1 */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeSlide}
        >
          {/* Images */}
          <div className="w-full flex flex-col items-center justify-center md:pt-16 gap-8 md:items-start md:justify-start md:flex-row md:w-auto">
            {images.slice(0, 2).map((img, index) => (
              <motion.img
                key={index}
                src={img?.src}
                alt={img?.alt || `Interior ${index + 1}`}
                className="w-full max-w-[320px] h-[320px] object-cover shadow-lg rounded-xl"
                loading="lazy"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              />
            ))}
          </div>

          {/* Text */}
          <motion.div
            className="max-w-[440px] w-full text-md leading-relaxed pt-4 md:pt-24 mx-auto md:mx-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeSlide}
          >
            {paragraphs[0] || "Paragraph content goes here."}
          </motion.div>
        </motion.div>

        {/* Section 2 */}
        <motion.div
          className="flex flex-col-reverse md:flex-row justify-center items-start gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeSlide}
        >
          {/* Text */}
          <motion.div
            className="max-w-[440px] w-full text-md leading-relaxed pt-4 md:pt-24 mx-auto md:mx-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeSlide}
          >
            {paragraphs[1]}
          </motion.div>

          {/* Images */}
          <div className="w-full flex flex-col items-center justify-center gap-8 md:items-start md:justify-start md:flex-row md:w-auto">
            {images.slice(2, 4).map((img, index) => (
              <motion.img
                key={index + 2}
                src={img?.src}
                alt={img?.alt || `Interior ${index + 3}`}
                className="w-full max-w-[320px] h-[320px] object-cover shadow-lg rounded-xl"
                loading="lazy"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteriorDesign;
