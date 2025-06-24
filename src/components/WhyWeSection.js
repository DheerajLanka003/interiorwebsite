import React from "react";

const WhyWeSection = ({ whyWeSection }) => {
  const { title, points } = whyWeSection || {};

  return (
    <section className="bg-[#010822] py-12 px-4 sm:px-6 lg:px-8 text-white font-inter">
      <div className="max-w-7xl mx-auto mt-2">
        {/* Left-aligned heading with line */}
        <div className="flex items-center mb-4 mt-4">
          <h2 className="text-2xl sm:text-2xl font-semibold tracking-widest uppercase mr-2">
            {title}
          </h2>
          <div className="flex-grow h-[1px] bg-gray-400" />
        </div>

        {/* Points with big dot */}
        <div className="max-w-3xl space-y-4 text-left text-sm sm:text-base text-gray-200">
          {points?.map((point, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className="text-lg leading-5 text-white bold ">➡</div>
              <div>
                <span className="font-semibold text-white">{point.heading}:</span> {point.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWeSection;
