import React from "react";

const FeatureCard = ({ title, description, image }) => {
  return (
    <div
      className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-[320px] xl:max-w-[360px] overflow-hidden group shadow-md hover:shadow-lg transition-shadow duration-300 text-white mx-auto"
      style={{
        aspectRatio: "9 / 11",
        borderTopLeftRadius: "16px",
        borderTopRightRadius: "16px",
        borderBottomRightRadius: "80px",
        borderBottomLeftRadius: "16px",
      }}
    >
      {/* Background image */}
      {image && (
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
        />
      )}

      {/* Bottom-aligned text with dark overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4 text-center bg-black/40 text-white">
        <h3 className="font-semibold tracking-wide mb-1 text-lg drop-shadow-lg">
          {title}
        </h3>
        <p className="text-sm drop-shadow-md">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
