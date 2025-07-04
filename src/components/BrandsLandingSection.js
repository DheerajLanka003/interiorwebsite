import React from "react";

const BrandsLandingSection = ({ brandData }) => {
  const { sectionTitle, brands } = brandData || {};

  return (
    <div className="text-white py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center relative">
        {/* Title */}
        <div className="font-josefin inline-block bg-[#020B23] text-white font-bold uppercase text-3xl px-6 py-3 absolute md:-top-8 -top-12 left-1/2 transform -translate-x-1/2 border border-gray-500 tracking-wide">
          {sectionTitle}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 border border-gray-500 mt-2 sm:mt-8">
          {brands?.map((brand, index) => (
            <div key={index} className="p-[53px] border-r border-gray-500">
              <a href={brand.link} target="_blank" rel="noopener noreferrer">
                <img
                  src={brand.image}
                  alt={brand.alt}
                  className="mt-8 rounded-lg shadow-lg w-full h-[200px] object-cover hover:opacity-80 transition-opacity"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandsLandingSection;
