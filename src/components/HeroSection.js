import React from "react";

const HeroSection = () => {
  return (
    <>
      <div className="relative w-full  h-screen flex items-center justify-center text-white">
        {/* Background Image */}
        <img
          src="/herobanner.jpg"
          alt="Real estate property background"
          className="object-cover absolute inset-0 size-full"
        />

        {/* Content */}
        <div className="relative flex flex-col items-start w-full max-w-7xl max-md:max-w-full">

          <h1 className="mt-2 text-6xl text-white max-md:mt-10 max-md:max-w-full max-md:text-4xl font-josefin">
            Find Your Dream
            <br />
            Home Today
          </h1>

          <div className="flex flex-col mt-5 max-w-full text-xl w-[615px]">
            <p className="text-white max-md:max-w-full font-josefin text-md">
              Welcome to our real estate agency, where your dream home awaits.
              <br />
              Browse our listings and find the perfect property for you.
            </p>


          </div>
        </div>
      </div>

    </>
  );
};

export default HeroSection;
