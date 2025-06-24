import React from "react";

const VisionSection = ({ data }) => {
  const {
    heading,
    paragraphs = [],
    buttonText,
    images = [],
  } = data || {};

  return (
    <section className="bg-[#020B23] text-white py-10 px-4 sm:px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">{heading}</h2>
          {paragraphs.map((para, index) => (
            <p key={index} className="text-md md:text-md mb-4">
              {para}
            </p>
          ))}
          {buttonText && (
            <button className="bg-white text-black px-5 py-2 rounded shadow hover:bg-gray-200 transition">
              {buttonText}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div className="flex items-center justify-center">
            <img
              src={images[0]}
              alt="Vision 1"
              className="w-full h-52 sm:h-64 object-cover rounded shadow-md border-4"
            />
          </div>
          <div className="flex flex-col justify-between gap-4 sm:gap-6">
            <img
              src={images[1]}
              alt="Vision 2"
              className="w-full h-52 sm:h-28 md:h-32 lg:h-64 object-cover rounded shadow-md border-4"
            />
            <img
              src={images[2]}
              alt="Vision 3"
              className="w-full h-52 sm:h-28 md:h-32 lg:h-64 object-cover rounded shadow-md border-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
