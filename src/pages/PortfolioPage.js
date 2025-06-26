import React from "react";
import InteriorDesign from "../components/InteriorDesign";
import PortfolioGallery from "../components/PortfolioGallery";
import config from "../config/config.json";
import AnimatedSection from "../components/AnimatedSection";


const PortfolioPage = () => {
  const { interiorDesignSection, portfolioGallery } = config.portfolioPage
  return (
    <div className="bg-[#061233]">
      <InteriorDesign interiorDesignSection={interiorDesignSection} />
      <AnimatedSection>
                <PortfolioGallery data={portfolioGallery} />
      </AnimatedSection>
    </div>
  );
};

export default PortfolioPage;
