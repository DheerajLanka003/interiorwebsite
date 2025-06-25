import React from "react";
import HeroSection from "../components/HeroSection";
import BrandsLandingSection from "../components/BrandsLandingSection";
import ImageGrid from "../components/ImageGrid";
import config from "../config/config.json";
import OurServices from "../components/OurServices";

const HomePage = () => {
  const {
    heroSection,
    ourServices,
    brandData,
    galleryData
  } = config.homePage;
  return (
    <section className="flex bg-[#061233] overflow-hidden relative flex-col items-center font-semibold max-md:pb-24">
      <HeroSection heroSection={heroSection} />
      <OurServices services={ourServices} />
      <BrandsLandingSection brandData={brandData} />
      <ImageGrid galleryData={galleryData} />
    </section>
  );
};

export default HomePage;
