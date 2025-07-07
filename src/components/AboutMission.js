import React from "react";
import { Link } from "react-router-dom";

const AboutMission = ({ data }) => {
  const { title, description, icons, paragraphs, button } = data;

  return (
    <section className="bg-[#061233] text-white py-4 md:py-16 px-4 text-center">
      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold mb-4">{title}</h2>

      {/* Subtitle */}
      <p className="max-w-4xl mx-auto mb-12 text-md md:text-md">
        {description}
      </p>

      {/* Icon Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 max-w-6xl mx-auto mb-12">
        {icons.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-sm md:text-sm"
          >
            <img
              src={item.icon}
              alt={item.alt}
              className="w-20 h-20 mb-2 border-2 p-4 rounded-full object-contain"
            />
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      {/* Paragraphs */}
      <div className="max-w-4xl mx-auto text-md md:text-md space-y-4 mb-10">
        {paragraphs.map((para, idx) => (
          <p key={idx} className="leading-relaxed">
            {para}
          </p>
        ))}
      </div>

      {/* Call to Action */}
      <Link to={button.link}>
        <button className="bg-white text-black font-semibold px-6 py-2 rounded hover:bg-gray-200 transition">
          {button.label}
        </button>
      </Link>
    </section>
  );
};

export default AboutMission;
