import React from "react";

const AboutHeroSection = () => {
  return (
    <div
      className="relative h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/about-hero.jpg')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center ">
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-in font-megrim">
            SETSPACE
          </h1>
          <p className="text-lg md:text-2xl animate-fade-in delay-500 font-macondo">
            Home Essentials for Substainment Living
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutHeroSection;
