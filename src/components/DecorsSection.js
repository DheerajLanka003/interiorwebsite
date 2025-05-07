import React from "react";
import marketData from "../data/Marketdata.json";

const DecorsSection = () => {
  return (
    <div className="text-white px-4 flex flex-col items-center pt-14">
      <h2 className="text-2xl md:text-3xl font-semibold text-center mb-2">
        DECORS
      </h2>

      <div className="p-2 grid grid-cols-2 md:grid-cols-5 gap-2 max-w-6xl w-full">
        {marketData.decors.map((item, index) => (
          <div key={index} className="p-2 h-full flex flex-col justify-between">
            {item.image && (
              <img
                src={item.image}
                alt={`Decor ${index + 1}`}
                className="w-full h-[200px] object-cover mb-8 rounded"
              />
            )}
            {item.text && (
              <p className="text-md leading-snug flex items-center justify-center h-full">
                {item.text}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>

  );
};

export default DecorsSection;
