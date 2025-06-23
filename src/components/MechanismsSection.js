import React from "react";
import config from "../config/config.json";

const MechanismsSection = () => {
  const { sectionTitle, content } = config.pages.mechanismsPage;

  return (
    <section className="bg-[#010822] text-white py-10">
      <div className="text-center text-white text-sm tracking-[0.3em] uppercase mb-6 mt-28 px-4">
        {sectionTitle}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Left - Text Block */}
          <div className="bg-gray-400 text-black p-6 md:p-10 w-full md:w-1/2 rounded-lg">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-snug">
              {content.heading}
            </h2>
            <p className="text-sm md:text-base">{content.paragraph}</p>
          </div>

          {/* Right - Image */}
          <div className="w-full md:w-1/2">
            <img
              src={content.image}
              alt="Mechanism"
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MechanismsSection;
