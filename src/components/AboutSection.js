import React from "react";

const AboutSection = ({ data }) => {
  const { title, paragraphs, image } = data;

  return (
    <section className="bg-[#061233] text-white py-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Text Section */}
        <div>
          <h2 className="flex items-center flex-wrap text-xl md:text-3xl tracking-widest font-semibold text-white mb-6 uppercase">
            <span className="mr-4">{title}</span>
            <span className="flex-grow h-px bg-white mt-2 md:mt-0"></span>
          </h2>

          {paragraphs.map((para, i) => (
            <p
              key={i}
              className={`text-gray-300 leading-relaxed ${
                i === 0 ? "mb-4" : "mt-4"
              } text-sm md:text-base`}
            >
              {para}
            </p>
          ))}
        </div>

        {/* Image Section */}
        <div className="rounded-lg overflow-hidden border border-white max-h-[500px]">
          <img
            src={image}
            alt="Interior"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
