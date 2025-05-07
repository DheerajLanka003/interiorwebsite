import React from "react";

const SpacePlanningCard = () => {
  return (
    <div className="bg-gradient-to-b from-[#004E71] via-[#1e6d8d] to-[#f0f4f8] rounded-[2rem] px-6 py-12 sm:px-12 md:py-16 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between shadow-lg gap-12 lg:gap-24 my-24">
      {/* Image */}
      <div className="w-full lg:w-1/2">
        <img
          src="/space-planning.png" // Replace with actual path
          alt="Space Planning"
          className="rounded-xl w-full h-auto"
        />
      </div>

      {/* Text */}
      <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-start text-center lg:text-left">
        <h2 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight">
          Space
          <br />
          Planning
        </h2>
      </div>
    </div>
  );
};

export default SpacePlanningCard;
