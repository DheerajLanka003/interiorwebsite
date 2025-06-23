import React from "react";
import config from "../config/config.json";

const PlantingPromotionsSection = () => {
  const { heading, items } = config.pages.plantingPage.promotions;

  return (
    <section className="bg-[#010822] text-white py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading with line */}
        <div className="flex items-center mb-8">
          <h2 className="text-2xl font-bold tracking-wide whitespace-nowrap mr-4">
            {heading}
          </h2>
          <div className="flex-grow h-[3px] bg-white" />
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {items.map((item, index) => (
            <div key={index} className="text-center">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover mb-4 rounded"
              />
              <p className="font-medium">{item.title}</p>
              <p>
                <span className="line-through text-gray-400 mr-2">
                  {item.oldPrice}
                </span>
                <span className="text-white font-semibold">{item.newPrice}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlantingPromotionsSection;
