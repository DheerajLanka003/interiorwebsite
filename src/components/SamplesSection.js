import React from "react";
 
const SamplesSection = ({ title, images }) => {
  if (!images || images.length < 7) return null;
 
  return (
    <section className="bg-[#010822] py-10 px-4 text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-center md:text-left">{title}</h2>
 
        {/* Responsive stacking on small screens */}
        <div className="flex flex-col md:grid md:grid-cols-3 gap-4">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
              <img
                src={images[0]}
                alt="sample-1"
                className="w-full h-auto object-cover rounded-lg shadow-md"
              />
              <img
                src={images[1]}
                alt="sample-2"
                className="w-full h-auto object-cover rounded-lg shadow-md"
              />
            </div>
            <img
              src={images[2]}
              alt="sample-3"
              className="w-full object-cover rounded-lg shadow-md"
            />
          </div>
 
          {/* Middle Column */}
          <div className="flex items-center justify-center">
            <img
              src={images[3]}
              alt="sample-4"
              className="w-full md:h-[410px] object-cover rounded-lg shadow-md"
            />
          </div>
 
          {/* Right Column */}
          <div className="flex flex-col gap-4">
            <img
              src={images[4]}
              alt="sample-5"
              className="w-full object-cover rounded-lg shadow-md"
            />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
              <img
                src={images[5]}
                alt="sample-6"
                className="w-full h-auto object-cover rounded-lg shadow-md"
              />
              <img
                src={images[6]}
                alt="sample-7"
                className="w-full h-auto object-cover rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default SamplesSection;
 