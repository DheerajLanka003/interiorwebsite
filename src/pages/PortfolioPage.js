import React from "react";
import InteriorDesign from "../components/InteriorDesign";
import PortfolioGallery from "../components/PortfolioGallery";
import config from "../config/config.json";


const PortfolioPage = () => {
  const { interiorDesignSection, portfolioGallery } = config.portfolioPage
  return (
    <div>
      <InteriorDesign interiorDesignSection={interiorDesignSection} />
      <PortfolioGallery data={portfolioGallery} />
    </div>
  );
};

export default PortfolioPage;
