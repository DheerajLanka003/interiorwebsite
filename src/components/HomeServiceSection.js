import React from "react";
import FlipCard from "./FlipCard";

const HomeServiceSection = () => {
  const services = [
    { img: "/our1.jpg", name: "Hall Decorations" },
    { img: "/our2.jpg", name: "Portraits" },
    { img: "/our3.jpg", name: "Balcony Decor" },
    { img: "/our4.jpg", name: "Lightings" },
    { img: "/our5.jpg", name: "Planting" },
  ];

  return (
    <div className=" py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-white text-[24px] tracking-widest text-center mb-10 font-josefin">
          OUR SERVICES
        </h2>

        {/* Grid for first 3 items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
          {services.slice(0, 3).map((item, index) => (
            <FlipCard key={index} heading={item.name} img={item.img} />
          ))}
        </div>

        {/* Grid for last 2 items, centered */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-12">
          {services.slice(3).map((item, index) => (
            <FlipCard key={index + 3} heading={item.name} img={item.img} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeServiceSection;
