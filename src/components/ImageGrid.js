import React from "react";

const GalleryGrid = ({ galleryData }) => {
  const { title, images = [] } = galleryData || {};

  return (
    <div className="">
      <div className="md:pt-6 mb-10">
        <h3 className="text-white text-center text-2xl">{title}</h3>

        <div className="max-w-7xl mx-auto px-4 pt-8">
          {/* Desktop layout */}
          <div className="hidden md:grid grid-cols-6 gap-4">
            <div className="col-span-1 row-span-2 overflow-hidden rounded">
              <img
                src={images[0]?.src}
                alt={images[0]?.alt || "Gallery Image"}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="col-span-3 row-span-4 overflow-hidden rounded">
              <img
                src={images[1]?.src}
                alt={images[1]?.alt || "Gallery Image"}
                className="w-full h-[420px] object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="col-span-2 row-span-2 overflow-hidden rounded">
              <img
                src={images[2]?.src}
                alt={images[2]?.alt || "Gallery Image"}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="col-span-1 row-span-2 overflow-hidden rounded">
              <img
                src={images[3]?.src}
                alt={images[3]?.alt || "Gallery Image"}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="col-span-1 row-span-1 overflow-hidden rounded">
              <img
                src={images[4]?.src}
                alt={images[4]?.alt || "Gallery Image"}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="col-span-1 row-span-1 overflow-hidden rounded">
              <img
                src={images[5]?.src}
                alt={images[5]?.alt || "Gallery Image"}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* Mobile/Tablet layout */}
          <div className="grid md:hidden grid-cols-1 gap-4">
            {images.map((img, index) => (
              <div key={index} className="overflow-hidden rounded">
                <img
                  src={img.src}
                  alt={img.alt || `Gallery Image ${index + 1}`}
                  className="w-full h-[300px] object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryGrid;
