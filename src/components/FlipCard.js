import React from "react";

const FlipCard = ({ heading, img }) => {
  return (
    <div className="flip-card w-64 h-72 perspective ">
      <div className="flip-card-inner relative w-full h-full transition-transform duration-500 transform-style preserve-3d hover:rotate-y-180">
        
        {/* Front Side */}
        <div className="flip-card-front absolute w-full h-full backface-hidden">
          <img src={img} alt={heading} className="w-full h-full object-cover rounded" />
        </div>

        {/* Back Side */}
        <div className="flip-card-back absolute w-full h-full backface-hidden rotate-y-180 bg-white flex items-center justify-center rounded">
          <h2 className="text-black font-semibold text-lg">{heading}</h2>
        </div>

      </div>
    </div>
  );
};

export default FlipCard;
