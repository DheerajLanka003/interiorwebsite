import React from "react";

const OurProcess = ({ ourProcess }) => {
  const { processSteps = [], sampleImages = [] } = ourProcess || {};

  return (
    <div className="text-white px-6 py-1 md:px-16 max-w-7xl mx-auto">
      {/* Process Section */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-[18px] font-bold mb-6">Here’s our process:</h2>
        <ul className="list-disc list-inside space-y-1 text-base md:text-[16px]">
          {processSteps.map((step, index) => (
            <li key={index}>{step.description}</li>
          ))}
        </ul>
      </div>

      {/* Samples Section */}
      <div>
        <h3 className="text-xl md:text-2xl font-bold mb-6">Our Samples</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {sampleImages.map((sample, index) => (
            <img
              key={index}
              src={sample.url}
              alt={sample.alt}
              title={sample.title}
              className="rounded shadow-md object-cover w-full h-[200px]"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurProcess;
