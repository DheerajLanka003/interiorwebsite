import React from "react";
import { Link } from "react-router-dom";

const AboutMission = () => {
  return (
    <div className="bg-black text-white pt-16  px-4 text-center">
      <h2 className="text-3xl md:text-5xl font-bold mb-4">
        The Set Space Mission
      </h2>
      <p className="max-w-4xl mx-auto mb-12 text-sm md:text-xl">
        We believe in ethical and smart shopping. All of our products are
        carefully selected to ensure they align with our core values.
      </p>

      {/* Icon Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 max-w-7xl mx-auto mb-12">
        <div className="flex flex-col items-center">
          <img
            src="/tote.png"
            alt="Sustainable"
            className="w-20 h-20 mb-2 border-2 p-4 rounded-full"
          />
          <p>Sustainable</p>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/waste-bin.png"
            alt="Zero Waste"
            className="w-20 h-20 mb-2 border-2 p-4 rounded-full"
          />
          <p>Zero Waste</p>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/vegan.png"
            alt="Vegan"
            className="w-20 h-20 mb-2 border-2 p-4 rounded-full"
          />
          <p>Vegan</p>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/recycle.png"
            alt="Recycled"
            className="w-20 h-20 mb-2 border-2 p-4 rounded-full"
          />
          <p>Recycled</p>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/fair.png"
            alt="Fair Trade"
            className="w-20 h-20 mb-2 border-2 p-4 rounded-full"
          />
          <p>Fair Trade</p>
        </div>
      </div>

      {/* Description Text */}
      <div className="max-w-2xl mx-auto text-sm md:text-xl space-y-4 mb-8">
        <p>
          I'm a paragraph. Click here to add your own text and edit me. It’s
          easy. Just click “Edit Text” or double click me to add your own
          content and make changes to the font.
        </p>
        <p>
          This is a great space to write a long text about your company and your
          services. You can use this space to go into more detail about your
          company. Talk about your team and what services you provide.
        </p>
      </div>

      {/* Call-to-action Button */}
      <Link to="/portfolio">
        <button className="bg-white text-black font-semibold px-6 py-2 rounded hover:bg-gray-200 transition">
          View Services
        </button>
      </Link>
    </div>
  );
};

export default AboutMission;
