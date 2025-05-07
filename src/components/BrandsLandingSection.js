import React from "react";

const BrandsLandingSection = () => {
  return (
    <div className=" text-white py-20 ">
      <div className=" text-center relative ">
        {/* Title */}
        <div className="inline-block bg-[#020B23] text-white font-bold uppercase text-3xl px-6 py-3 absolute -top-7 left-1/2 transform -translate-x-1/2 border border-gray-500 tracking-wide">
          Brands & Designers
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 gap-4 border border-gray-500 mt-6">
          {/* Card Items */}
          {["https://placehold.co/200x200", "https://placehold.co/200x200", "https://placehold.co/200x200", "https://placehold.co/200x200"].map(
            (src, index) => (
              <div key={index} className=" p-[53px] border-r border-gray-500">
                <img
                  src={src}
                  alt={`Brand ${index + 1}`}
                  className="rounded-lg shadow-lg w-full h-[200px] object-cover "
                />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandsLandingSection;
