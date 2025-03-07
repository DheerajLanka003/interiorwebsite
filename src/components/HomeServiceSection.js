import React from "react";
import FlipCard from "./FlipCard";

const HomeServiceSection = () => {
  const services = [
    { img: "https://placehold.co/400x400", name: "Hall Decorations" },
    { img: "https://placehold.co/400x400", name: "Portraits" },
    { img: "https://placehold.co/400x400", name: "Balcony Decor" },
    { img: "https://placehold.co/400x400", name: "Lightings" },
    { img: "https://placehold.co/400x400", name: "Planting" },
  ];
  return (
    <div className="max-w-7xl mx-auto">
        <h1 className="text-center text-white text-5xl py-12">OUR SERVICES</h1>
        <div className=" grid grid-cols-3 gap-12">
        
        {services.map((item, index) => (
          <FlipCard key={index} heading={item.name} img={item.img} />
        ))}
      </div>
    </div>
  );
};

export default HomeServiceSection;
