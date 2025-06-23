import React from "react";
import config from "../config/config.json";

const WhyWeSection = () => {
  const { title, description } =
    config.pages.plantingPage.plantingProductSection.plantwhyWeSection;

  return (
    <section className="bg-[#010822] py-12 px-4 sm:px-6 lg:px-8 text-white font-inter">
      <div className="max-w-7xl mx-auto text-center mt-2">
        {/* Heading with line */}
        <div className="flex items-center justify-center mb-6 mt-4">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-widest uppercase mr-4">
            {title}
          </h2>
          <div className="flex-grow h-[1px] bg-gray-400" />
        </div>

        {/* Paragraph Text */}
        <p className="text-sm sm:text-base leading-relaxed max-w-3xl mx-auto text-gray-200">
          {description}
        </p>
      </div>
    </section>
  );
};

export default WhyWeSection;
