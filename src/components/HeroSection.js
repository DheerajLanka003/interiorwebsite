import React from "react";

const HeroSection = ({ heroSection }) => {
  const {
    backgroundImageUrl,
    headlinePrimary,
    descriptionPrimary,
    descriptionSecondary,
  } = heroSection || {};

  return (
    <div className=" relative w-full h-screen flex items-center justify-center text-white">
      {/* Background Image */}
      <img
        src={backgroundImageUrl}
        alt="Luxury real estate property banner"
        className="object-cover absolute inset-0 w-full h-full "
      />

      {/* Mobile Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40 " />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-7xl px-4 text-center">
        <h1 className="mt-2 font-josefin text-white text-3xl md:text-5xl lg:text-6xl leading-tight animate-slide-in">
          {headlinePrimary}
        </h1>

        <div className="flex flex-col mt-5 text-md md:text-xl font-josefin text-white max-w-3xl animate-slide-in">
          <p>
            {descriptionPrimary}
            <br />
            <span className="block md:pt-2 animate-slide-in">{descriptionSecondary}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
