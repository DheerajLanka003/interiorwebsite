import React from 'react';
import config from '../config/config.json';
import FeaturesSection from '../components/market/FeaturesSection';
import CustomCabinetry from '../components/CustomCabinetry';
import OurProcess from '../components/OurProcess';
import VisionSection from '../components/VisionSection';
import MarketServices from '../components/MarketServices';
import SpecialtiesSection from '../components/SpecialtiesSection';

const MarketPage = () => {
  const {
    featuresSection,
    customCabinetryData,
    ourProcess,
    services,
    visionSection,
    specialtiesSection,
  } = config?.marketPage || {};

  return (
    <div>
      <FeaturesSection section={featuresSection} />
      <CustomCabinetry customCabinetryData={customCabinetryData} />
      <OurProcess ourProcess={ourProcess} />
      <SpecialtiesSection data={specialtiesSection} />
      <MarketServices data={services} />
      <VisionSection data={visionSection} />
    </div>
  );
};

export default MarketPage;
