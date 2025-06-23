import React from "react";
import AboutHeroSection from "../components/AboutHeroSection";
import AboutMission from "../components/AboutMission";
import config from "../config/config.json";
import NewInAboutSection from "../components/NewInAboutSection";
import AboutSection from "../components/AboutSection";
import AlsoNewInSection from "../components/AlsoNewInSection";

const AboutPage = () => {
  const {heroSection,newInSection,aboutSection,alsoNewInSection,aboutMissionData} = config?.pages?.aboutPage || {};
  return (
    <>
      <AboutHeroSection heroSection={heroSection}/>
      <NewInAboutSection  newInSection={newInSection} />
      <AboutSection data={aboutSection}/>
      <AlsoNewInSection data={alsoNewInSection} />
      <AboutMission data={aboutMissionData} />
    </>
  );
};

export default AboutPage;
