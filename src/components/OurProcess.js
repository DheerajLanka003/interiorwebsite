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

      
    </div>
  );
};

export default OurProcess;
