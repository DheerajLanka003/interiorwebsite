import React from "react";

const ArtsSection = () => {
  return (
    <div className="relative text-white overflow-hidden">
      {/* Diagonal background overlay */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="w-full h-full  clip-diagonal" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center uppercase font-josefin">Arts</h2>

        {/* Section 1: Text Left, Image Right */}
        <div className="grid grid-cols-1 md:grid-cols-2  items-center">
          {/* Text Left */}
          <div className="text-center md:text-left">
            <p className="text-base sm:text-lg md:text-xl max-w-md mx-auto md:mx-0 font-josefin">
              I'm a paragraph. Click here to add your own text and edit me. It's easy.
              Just click 'Edit Text' or double click me to add your own content and make
              changes to the font. Feel free to drag and drop me anywhere you like on your
              page.
            </p>
          </div>

          {/* Image Right */}
          <div className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] flex justify-center items-center mt-6 rounded-md">
            <img src="/artsleft4.jpg" alt="" className="absolute w-40 sm:w-48 md:w-64 h-56 sm:h-64 md:h-80 z-10" />
            <img src="/artsleft1.jpg" alt="" className="absolute w-20 sm:w-28 md:w-32 h-28 sm:h-36 md:h-40 top-0 left-16 sm:left-10 md:left-20 z-20"  />
            <img src="/artsleft3.jpg" alt="" className="absolute w-32 sm:w-40 md:w-48 h-40 sm:h-52 md:h-60 top-8 right-4 md:right-10 z-30" />
            <img src="/artsleft2.jpg" alt="" className="absolute w-28 sm:w-36 md:w-40 h-36 sm:h-44 md:h-52 bottom-0 left-6 sm:left-10 md:left-20 z-20" />
          </div>
        </div>

        {/* Section 2: Image Left, Text Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          {/* Image Left */}
          <div className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] flex justify-center items-center rounded-md space-y-8">
            <img src="/artsright4.jpg" alt="" className="absolute w-40 sm:w-48 md:w-64 h-56 sm:h-64 md:h-80 z-10" />
            <img src="/artsright1.jpg" alt="" className="absolute w-20 sm:w-28 md:w-32 h-28 sm:h-36 md:h-40 top-2 left-16 sm:left-10 md:left-14 z-20" />
            <img src="/artsright3.jpg" alt="" className="absolute w-32 sm:w-40 md:w-48 h-40 sm:h-52 md:h-60 top-28 left-60 md:left-[360px] z-30" />
            <img src="/artsright2.jpg" alt="" className="absolute w-28 sm:w-36 md:w-40 h-36 sm:h-44 md:h-52 top-64 left-6 sm:left-10 md:left-8 z-20" />
          </div>

          {/* Text Right */}
          <div className="text-center md:text-left">
            <p className="text-base sm:text-lg md:text-xl max-w-md mx-auto md:mx-0 font-josefin">
              I'm a paragraph. Click here to add your own text and edit me. It's easy.
              Just click 'Edit Text' or double click me to add your own content and make
              changes to the font. Feel free to drag and drop me anywhere you like on your
              page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtsSection;
