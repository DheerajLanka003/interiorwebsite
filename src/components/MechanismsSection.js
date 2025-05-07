import React from "react";
import marketData from "../data/Marketdata.json";

const MechanismsSection = () => {
  const mechanism = marketData.mechanisms[0];

  return (
    <div className="relative  text-white px-4 py-16 lg:py-28 overflow-hidden">
      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-semibold text-center mb-10">
        {mechanism.title}
      </h2>

      {/* Background shape – only visible on large screens */}
      <div className="hidden lg:block absolute top-48 left-48 w-[400px] h-[358px] bg-[#D9D9D91F]  z-0" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        {/* Image */}
        <div className="w-full lg:w-2/3 flex justify-center lg:justify-start lg:ml-48 rounded-lg">
          <img
            src="/mechanisms.jpg"
            alt="Kitchen"
            className="w-[220px] sm:w-[250px] lg:w-[300px]  object-cover"
          />
        </div>

        {/* Top Text */}
        <div className="w-full lg:w-2/3 text-sm md:text-base pt-6 lg:pt-24 leading-relaxed flex items-center px-2 lg:px-0 lg:mr-52">
          <p className="text-center lg:text-left">{mechanism.topText}</p>
        </div>
      </div>

      {/* Bottom Text – position varies by screen size */}
      <div className="relative mt-10 lg:absolute lg:top-[510px] lg:left-48 lg:w-[1200px] lg:h-[280px] bg-[#D9D9D91F]  p-6 lg:p-24 flex items-end justify-end z-0">
        <p className="text-sm md:text-base leading-relaxed text-left max-w-xl">
          {mechanism.bottomText}
        </p>
      </div>
    </div>
  );
};

export default MechanismsSection;
