import React from "react";
import { Link } from "react-router-dom";
import FeatureCard from "./FeatureCard";

const FeaturesSection = ({ section }) => {
  if (!section) return null;

  const { introText, features } = section;

  return (
    <section className="max-w-7xl mx-auto mt-6 px-4 sm:px-6 lg:px-8 py-16 text-white">
      {introText && (
        <p className="mb-10 text-center max-w-3xl mx-auto text-base sm:text-lg md:text-[16px] leading-relaxed px-2">
          {introText}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {features.map((item, idx) => (
          <Link to={item.link} key={idx} className="w-full">
            <FeatureCard {...item} />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
