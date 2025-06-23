import React from "react";
import config from "../config/config.json";

const DesignProcessSection = () => {
  const { title, paragraphs, images } =
    config.pages.mechanismsPage.designProcessSection;

  return (
    <section className="bg-[#010822] text-white py-12 px-4 md:px-12 overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 items-center md:items-start justify-between">
        {/* Text Section */}
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          {paragraphs.map((text, idx) => (
            <p key={idx} className="text-sm md:text-base text-gray-300 leading-relaxed">
              {text}
            </p>
          ))}
        </div>

        {/* Image Stack */}
        <div className="md:w-1/2 flex justify-center relative">
          <div className="flex items-end relative">
            {images.map((src, index) => {
              const baseStyle =
                "w-56 md:w-64 lg:w-72 h-80 rounded-xl overflow-hidden shadow-xl object-cover transition-transform duration-300";

              // Rotation & positioning
              const rotation =
                index === 0
                  ? "-rotate-10 -mr-12 z-10"
                  : index === 1
                  ? "z-20"
                  : "rotate-10 -ml-12 z-10";

              return (
                <img
                  key={index}
                  src={src}
                  alt={`design-${index + 1}`}
                  className={`${baseStyle} ${rotation}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignProcessSection;
