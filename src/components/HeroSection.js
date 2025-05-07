import React from "react";
import CategoryNavigationLandingSection from "./CategoryNavigationLandingSection";

const HeroSection = () => {
  return (
    <>
      <div className="relative w-full  h-screen flex items-center justify-center text-white">
        {/* Background Image */}
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/c204cd58ef4cd1e1cd137ad24ed4ae57df216af3616f0be24cd474297d0b951a?placeholderIfAbsent=true&apiKey=b20563635aac4a0f804507618d6c1ddb"
          alt="Real estate property background"
          className="object-cover absolute inset-0 size-full"
        />

        {/* Content */}
        <div className="relative flex flex-col items-start w-full max-w-7xl max-md:max-w-full">
          {/* <hr className="shrink-0 self-stretch h-px bg-white  max-md:max-w-full" /> */}

          <h1 className="mt-52 text-6xl text-white max-md:mt-10 max-md:max-w-full max-md:text-4xl">
            Find Your Dream
            <br />
            Home Today
          </h1>

          <div className="flex flex-col mt-5 max-w-full text-xl w-[615px]">
            <p className="text-white max-md:max-w-full">
              Welcome to our real estate agency, where your dream home awaits.
              <br />
              Browse our listings and find the perfect property for you.
            </p>

            <div className="flex gap-10 self-start mt-11 max-md:mt-10">
              <button className="overflow-hidden py-4 px-12 text-xl font-semibold rounded-xl cursor-pointer text-black bg-white max-md:px-5">
                View
              </button>
              <button className="overflow-hidden py-4 px-8 text-xl font-semibold rounded-xl cursor-pointer text-white border border-white border-solid bg-slate-950 max-md:px-5">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <CategoryNavigationLandingSection />
      </div>
    </>
  );
};

export default HeroSection;
