import React from "react";
import HeroSection from "../components/HeroSection";
import HomeServiceSection from "../components/HomeServiceSection";
import BrandsLandingSection from "../components/BrandsLandingSection";
import ImageGrid from "../components/ImageGrid";

const HomePage = () => {
  return (
    <section className="flex overflow-hidden relative flex-col items-center font-semibold   max-md:pb-24">
      <HeroSection />
      <HomeServiceSection />
      <BrandsLandingSection />
      <ImageGrid />
    </section>
  );
};

export default HomePage;
