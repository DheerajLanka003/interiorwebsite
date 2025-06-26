import React from "react";
import ImageGallerySection from "../components/ImageGallerySection";
import CollaborationsSection from "../components/CollaborationsSection";
import ArtsSection from "../components/ArtsSection";
import config from "../config/config.json";
import AnimatedSection from "../components/AnimatedSection"; // newly created

const CollabPage = () => {
  const { heroBanner, artsSection, collaboration } = config.collabPage;

  return (
    <div className="bg-[#061233]">
      <AnimatedSection>
        <ImageGallerySection heroBanner={heroBanner} />
      </AnimatedSection>

      <AnimatedSection>
        <ArtsSection artsSection={artsSection} />
      </AnimatedSection>

        <CollaborationsSection collaboration={collaboration} />
    </div>
  );
};

export default CollabPage;
