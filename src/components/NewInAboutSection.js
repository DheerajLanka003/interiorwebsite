import React from "react";

const NewInAboutSection = ({ newInSection }) => {
  const { title, paragraphs, images } = newInSection || {};
  return (
    <section className="bg-[#061233] text-white py-20 px-4 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Image Grid */}
        <div className="grid grid-cols-2 gap-4 justify-center items-center">
          {images.map((img, index) => (
            <div
              key={index}
              className={`flex justify-center items-center ${
                index === 2 ? "col-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={`Image ${index + 1}`}
                className="w-full max-w-[300px] border-8 border-white object-cover"
              />
            </div>
          ))}
        </div>

        {/* Text Section */}
        <div>
          <h2 className="flex items-center flex-wrap text-xl tracking-widest font-semibold text-white mb-6">
            <span className="mr-4 text-2xl md:text-3xl">{title}</span>
            <span className="flex-grow h-px bg-white mt-2 md:mt-0"></span>
          </h2>

          {paragraphs.map((para, i) => (
            <p
              key={i}
              className="text-gray-300 leading-relaxed mb-6 text-sm md:text-base"
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewInAboutSection;
