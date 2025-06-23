import React from "react";
import config from "../config/config.json";

const MechTestimonialsSection = () => {
  const { title, backgroundImage, testimonials } =
    config.pages.mechanismsPage.testimonialsSection;

  return (
    <section
      className="bg-[#010822] text-white py-12 px-4 md:px-12 bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-10">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-black bg-opacity-40 text-white px-6 py-8 rounded-lg"
            >
              <p className="text-yellow-400 text-3xl mb-4">“</p>
              <p className="text-sm md:text-base font-medium mb-4">
                {testimonial.quote}
              </p>
              <p className="text-yellow-500 font-semibold">- {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MechTestimonialsSection;
