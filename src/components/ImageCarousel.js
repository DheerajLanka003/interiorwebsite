import React, { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";


const images = [
  { src: "/images/room1.jpg", alt: "Modern room" },
  { src: "/images/room2.jpg", alt: "Minimalist room" },
  { src: "/images/room3.jpg", alt: "Art wall" },
  { src: "/images/room4.jpg", alt: "Boho style" },
  { src: "/images/room5.jpg", alt: "Colorful sofa" },
];
  


const ImageCarousel = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(1);

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const getCardStyle = (index) => {
    if (index === activeIndex)
      return "scale-105 z-20 mb-12 rotate-0";
    if ((index + 1) % images.length === activeIndex)
      return "rotate-[-12deg] lg:translate-x-[-280px] z-10";
    if ((index - 1 + images.length) % images.length === activeIndex)
      return "rotate-[12deg] lg:translate-x-[280px] z-10";
    return "hidden";
  };

  return (
    <div className="bg-[#0A0A23] md:py-12 px-4 text-center relative overflow-hidden">
      <h2 className="text-3xl font-medium text-white mb-12 md:mb-24">
        Our <span className="text-[#FFD700] font-semibold">Gallery</span>
      </h2>

      <div className="flex justify-center items-center relative h-[380px] md:gap-24">
        {images.map((img, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-500 ease-in-out w-[85vw] sm:w-[480px] md:w-[300px] h-[350px] rounded-3xl overflow-hidden shadow-xl ${getCardStyle(i)}`}
          >
            <img
              src={img.src}
              alt={img.alt || `Image ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center gap-4">
        <button
          onClick={prev}
          className="w-8 h-8 rounded-full bg-white text-[#66010B] shadow-md flex items-center justify-center hover:bg-[#66010B] hover:text-white transition-colors"
        >
          <IoIosArrowBack />
        </button>
        <button
          onClick={next}
          className="w-8 h-8 rounded-full bg-[#66010B] text-white shadow-md flex items-center justify-center hover:bg-white hover:text-[#66010B] transition-colors"
        >
          <IoIosArrowForward />
        </button>
      </div>
    </div>
  );
};

export default ImageCarousel;
