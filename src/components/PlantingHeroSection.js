import React from "react";
import config from "../config/config.json";

const PlantingHeroSection = () => {
  const { title, description, image } = config.pages.plantingPage.hero;

  return (
    <div
      className="relative w-full h-[60vh] md:h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${image})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-10" />

      {/* Content */}
      <div className="relative z-10 px-4 md:px-16 w-full max-w-2xl text-white">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default PlantingHeroSection;
