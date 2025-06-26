import React from "react";
import { motion } from "framer-motion";

const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const OurServices = ({ services = [] }) => {
  return (
    <section className="text-white py-6 md:py-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl font-bold font-josefin mb-8">OUR SERVICES</h2>
        <div className="md:space-y-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={index % 2 === 0 ? slideInLeft : slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className={`flex flex-col md:flex-row ${
                index % 2 !== 0 ? "md:flex-row-reverse items-center" : "flex items-center"
              } gap-8 md:gap-24 p-8 md:p-4`}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-[350px] h-[200px] object-cover rounded-md"
              />
              <div className="text-left md:text-left max-w-xl">
                <h3 className="text-lg mb-2 md:mb-4">{service.title}</h3>
                <p className="text-sm font-thin text-gray-300">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
