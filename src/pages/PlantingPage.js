import React from "react";
import PlantingHeroSection from "../components/PlantingHeroSection";
import PlantingPromotionsSection from "../components/PlantingPromotionsSection";
import PlantingProductSection from "../components/PlantingProductSection";
import WhyWeSection from "../components/WhyWeSection"; // ✅ Import the component

const PlantingPage = () => {
  return (
    <>
      <PlantingHeroSection />
      <PlantingPromotionsSection />
      <PlantingProductSection />
      <WhyWeSection /> {/* ✅ Use the correct PascalCase component */}
    </>
  );
};

export default PlantingPage;
