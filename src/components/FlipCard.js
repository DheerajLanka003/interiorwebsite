import React from "react";

const FlipCard = ({ heading, img }) => {
  console.log(heading, img, "data");
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        {/* Front Side */}
        <div className="flip-card-front">
          <img src={img} alt={img} className="rounded"/>
        </div>

        {/* Back Side */}
        <div className="flip-card-back">
          <h2>{heading}</h2>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
