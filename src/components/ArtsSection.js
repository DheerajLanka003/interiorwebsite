import React from "react";

const ArtsSection = ({ artsSection }) => {
  const { contentBlocks = [], gallery = {} } = artsSection || {};
  const { images = [] } = gallery;

  return (
    <div className="relative text-white overflow-hidden bg-[#061233]">
      {/* Diagonal background overlay */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="w-full h-full clip-diagonal" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center uppercase font-josefin">Arts</h2>

        {/* Section 1: Image First on Mobile/Tablet, Text Later */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:mt-10">
          {/* Image - First in mobile/tablet, second in desktop */}
          <div className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] flex justify-center items-center mt-4 md:mt-6 rounded-md order-1 md:order-2">
            <img src={images[7]} alt="" className="absolute w-40 sm:w-48 md:w-64 h-56 sm:h-64 md:h-80 z-10" />
            <img src={images[4]} alt="" className="absolute w-20 sm:w-28 md:w-32 h-28 sm:h-36 md:h-40 top-0 left-16 sm:left-10 md:left-20 z-20" />
            <img src={images[6]} alt="" className="absolute w-32 sm:w-40 md:w-48 h-40 sm:h-52 md:h-60 top-8 right-4 md:right-10 z-30" />
            <img src={images[5]} alt="" className="absolute w-28 sm:w-36 md:w-40 h-36 sm:h-44 md:h-52 bottom-0 left-6 sm:left-10 md:left-20 z-20" />
          </div>

          {/* Text - Second in mobile/tablet, first in desktop */}
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="text-base sm:text-lg md:text-xl max-w-md mx-auto md:mx-0 font-josefin">
              {contentBlocks[0]?.text}
            </p>
          </div>
        </div>

        {/* Section 2: Image First on Mobile/Tablet, Text Later */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-6 md:mt-16">
          {/* Image - First in mobile/tablet, second in desktop */}
          <div className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] flex justify-center items-center rounded-md order-1 md:order-1">
            <img src={images[3]} alt="" className="absolute w-40 sm:w-48 md:w-64 h-56 sm:h-64 md:h-80 z-10" />
            <img src={images[0]} alt="" className="absolute w-20 sm:w-28 md:w-32 h-28 sm:h-36 md:h-40 top-2 left-16 sm:left-10 md:left-14 z-20" />
            <img src={images[2]} alt="" className="absolute w-32 sm:w-40 md:w-48 h-40 sm:h-52 md:h-60 top-28 left-56 md:left-90 md:left-[360px] z-30" />
            <img src={images[1]} alt="" className="absolute w-28 sm:w-36 md:w-40 h-36 sm:h-44 md:h-52 top-64 left-6 sm:left-10 md:left-8 z-20" />
          </div>

          {/* Text - Second in mobile/tablet, first in desktop */}
          <div className="text-center md:text-left order-2 md:order-2">
            <p className="text-base sm:text-lg md:text-xl max-w-md mx-auto md:mx-0 font-josefin">
              {contentBlocks[1]?.text}
            </p>
          </div>
        </div>
      </div>
    </div>

  );
};

export default ArtsSection;
