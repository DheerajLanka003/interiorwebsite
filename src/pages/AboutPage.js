import React from "react";
import AboutHeroSection from "../components/AboutHeroSection";
import SpacePlanningCard from "../components/SpacePlanningCard";
import KidsBedroomCard from "../components/KidsBedroomCard";
import AboutSlider from "../components/AboutSlider";
import AboutMission from "../components/AboutMission";

const AboutPage = () => {
  return (
    <>
      <AboutHeroSection />
      <AboutSlider />
      <SpacePlanningCard />
      <KidsBedroomCard />
      <AboutMission />
    </>
  );
};

export default AboutPage;
