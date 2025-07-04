import React from "react";

const AlsoNewInSection = ({ data }) => {
  const { heading, items } = data;

  return (
    <section className="bg-[#061233] text-white py-10 md:py-16 px-4 md:px-20 ">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center mb-12">
          <div></div>
          <h2 className="flex items-center text-xl md:text-3xl tracking-widest font-semibold uppercase">
            <span className="mr-4">{heading}</span>
            <span className="flex-grow h-px bg-white mt-2 md:mt-0"></span>
          </h2>
        </div>

        {/* Cards */}
        {items.map((item, index) => {
          const isImageLeft = index % 2 === 0;
          const sectionId = item.title.toLowerCase().replace(/\s+/g, "-");
          console.log(sectionId,"id ")
          return (
            <div
              key={index}
              id={sectionId}
              className={`flex flex-col ${
                isImageLeft ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-8 mb-16`}
            >
              {/* Image */}
              <div className="md:w-1/2 w-full rounded overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text */}
              <div className="md:w-1/2 w-full ">
                <h3 className="text-xl md:text-2xl font-semibold mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed ">
                  {item.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AlsoNewInSection;
