import React from "react";

const GalleryGrid = () => {
  const images = [
    "/space6.png", // small left top
    "/space4.png", // large center
    "/space3.png", // right top
    "/space5.png", // left bottom
    "/space2.png", // right mid
    "/space1.png", // right bottom
  ];

  return (
    <div className= "py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="hidden md:grid grid-cols-6 grid-rows-4 gap-4">
          {/* Desktop layout (shown on md and up) */}

          <div className="col-span-1 row-span-2 overflow-hidden rounded">
            <img src={images[0]} alt="" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          </div>

          <div className="col-span-3 row-span-4 overflow-hidden rounded">
            <img src={images[1]} alt="" className="w-full h-[620px] object-cover transition-transform duration-300 hover:scale-105" />
          </div>

          <div className="col-span-2 row-span-2 overflow-hidden rounded">
            <img src={images[2]} alt="" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          </div>

          <div className="col-span-1 row-span-2 overflow-hidden rounded">
            <img src={images[3]} alt="" className="w-full h-[] object-cover transition-transform duration-300 hover:scale-105" />
          </div>

          <div className="col-span-1 row-span-1 overflow-hidden rounded">
            <img src={images[4]} alt="" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          </div>

          <div className="col-span-1 row-span-1 overflow-hidden rounded">
            <img src={images[5]} alt="" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          </div>
        </div>

        {/* Mobile/Tablet layout (shown below md) */}
        <div className="grid md:hidden grid-cols-1 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded">
              <img
                src={src}
                alt=""
                className="w-full h-[300px] object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryGrid;
