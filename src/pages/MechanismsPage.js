import React from "react";
import MechanismsSection from "../components/MechanismsSection";
import DesignProcessSection from "../components/DesignProcessSection";
import ToolsSection from "../components/ToolsSection";
import MechTestimonialsSection from "../components/MechTestimonialsSection";
import config from "../config/config.json";

const MechanismsPage = () => {
  const  {sectionTitle, content,designProcessSection,toolsSection,testimonialsSection} =  config?.mechanismsPage;
  return (
    <div className="bg-[#061233]">
      <MechanismsSection title={sectionTitle} content={content}/>
      <DesignProcessSection data={designProcessSection} />
      <ToolsSection data={toolsSection} />
      <MechTestimonialsSection  data={testimonialsSection}/>
    </div>
  );
};

export default MechanismsPage;
