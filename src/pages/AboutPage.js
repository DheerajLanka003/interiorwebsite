import React from "react";
import AboutHeroSection from "../components/AboutHeroSection";
import AboutMission from "../components/AboutMission";
import config from "../config/config.json";
import NewInAboutSection from "../components/NewInAboutSection";
import AboutSection from "../components/AboutSection";
import AlsoNewInSection from "../components/AlsoNewInSection";
import AnimatedSection from "../components/AnimatedSection";

const AboutPage = () => {
  const {
    heroSection,
    newInSection,
    aboutSection,
    alsoNewInSection,
    aboutMissionData,
  } = config?.aboutPage || {};

  return (
    <div className="bg-[#061233]">
        <AboutHeroSection heroSection={heroSection} />
      <AnimatedSection>
        <NewInAboutSection newInSection={newInSection} />
      </AnimatedSection>
      <AnimatedSection>
        <AboutSection data={aboutSection} />
      </AnimatedSection>
      <AnimatedSection>
        <AlsoNewInSection data={alsoNewInSection} />
      </AnimatedSection>
      <AnimatedSection>
        <AboutMission data={aboutMissionData} />
      </AnimatedSection>
    </div>
  );
};

export default AboutPage;
