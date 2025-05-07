import React from "react";

const KidsBedroomCard = () => {
  return (
    <div className="bg-gradient-to-b from-[#004E71] via-[#1e6d8d] to-[#f0f4f8] rounded-[2rem] p-8 md:p-12 lg:p-16 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-stretch justify-between shadow-lg">
      {/* Text */}

      <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-start text-center lg:text-left">
        <h2 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight">
          Kids Bedroom
          <br />
          Designing
        </h2>
      </div>

      {/* Image */}
      <div className="w-full lg:w-1/2">
        <img
          src="/kids-bedroom.png"
          alt="Kids Bedroom Designing"
          className="rounded-xl w-full h-auto"
        />
      </div>
    </div>
  );
};

export default KidsBedroomCard;
