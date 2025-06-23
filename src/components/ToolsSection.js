import React from "react";
import config from "../config/config.json";

const ToolsSection = () => {
  const { title, tools } = config.pages.mechanismsPage.toolsSection;

  return (
    <section className="bg-[#010822] text-white py-12 px-4 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">{title}</h2>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="relative h-60 border border-white overflow-hidden group "
            >
              {/* Tool Image */}
              <img
                src={tool.image}
                alt={`tool-${idx}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Overlay Text */}
              <div className="absolute inset-0 bg-black bg-opacity-10 flex items-center justify-center text-center px-4">
                <p className="text-white text-sm sm:text-base font-semibold whitespace-pre-line">
                  {tool.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
