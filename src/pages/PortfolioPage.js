import React from "react";
import InteriorDesign from "../components/InteriorDesign";
import PortfolioGallery from "../components/PortfolioGallery";
import config from "../config/config.json";


const PortfolioPage = () => {
  const { interiorDesignSection, portfolioGallery } = config.portfolioPage
  return (
    <div className="bg-[#061233]">
      <InteriorDesign interiorDesignSection={interiorDesignSection} />
      <PortfolioGallery data={portfolioGallery} />
    </div>
  );
};

export default PortfolioPage;
