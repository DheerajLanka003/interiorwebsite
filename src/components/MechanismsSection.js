import React from "react";

const MechanismsSection = ({ title, content }) => {
  return (
    <section className="bg-[#010822] text-white py-24">
      <div className="text-center text-white text-2xl tracking-[0.3em] uppercase py-6 px-4">
        {title}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
          {/* Left - Text Block (1/3) */}
          <div className="bg-gray-400 text-black p-6 md:p-10 w-full  md:col-span-1 h-full">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 leading-snug">
              {content.heading}
            </h2>
            <p className="text-sm md:text-base">{content.paragraph}</p>
          </div>

          {/* Right - Image (2/3) */}
          <div className="w-full md:col-span-3 h-full">
            <div className="h-full">
              <img
                src={content.image}
                alt="Mechanism"
                className="w-full h-full object-cover "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MechanismsSection;
