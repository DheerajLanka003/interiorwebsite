import React from "react";
import PlantingHeroSection from "../components/PlantingHeroSection";
import PlantingPromotionsSection from "../components/PlantingPromotionsSection";
import PlantingProductSection from "../components/PlantingProductSection";
import WhyWeSection from "../components/WhyWeSection";
import config from '../config/config.json';

const PlantingPage = () => {
  const {
    hero,
    promotions,
    plantingProductSection,
    plantwhyWeSection
  } = config?.plantingPage || {};

  return (
    <div className="bg-[#061233]">
      <PlantingHeroSection planthero={hero} />
      <PlantingPromotionsSection promotions={promotions} />
      <PlantingProductSection plantingProductSection={plantingProductSection} />
      <WhyWeSection whyWeSection={plantwhyWeSection} />
    </div>
  );
};

export default PlantingPage;
