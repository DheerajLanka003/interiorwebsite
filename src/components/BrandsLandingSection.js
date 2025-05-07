import React from "react";

const BrandsLandingSection = () => {
  return (
    <div className="text-white py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className=" text-center relative ">
        {/* Title */}
        <div className="font-josefin inline-block bg-[#020B23] text-white font-bold uppercase  text-3xl px-6 py-3 absolute md:-top-8 -top-12 left-1/2 transform -translate-x-1/2 border border-gray-500 tracking-wide">
          Brands & Designers
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border border-gray-500 mt-2 sm:mt-8">
          {/* Card Items */}
          {["/brand1.jpg", "/brand2.jpg", "/brand3.jpg", "/brand4.jpg"].map(
            (src, index) => (
              <div key={index} className=" p-[53px] border-r border-gray-500">
                <img
                  src={src}
                  alt={`Brand ${index + 1}`}
                  className="mt-8 rounded-lg shadow-lg w-full h-[200px] object-cover "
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
