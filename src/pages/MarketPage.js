import React from 'react';
import config from '../config/config.json';
import FeaturesSection from '../components/market/FeaturesSection';
import CustomCabinetry from '../components/CustomCabinetry';
import OurProcess from '../components/OurProcess';
import VisionSection from '../components/VisionSection';
import MarketServices from '../components/MarketServices';
import SpecialtiesSection from '../components/SpecialtiesSection';
import SamplesSection from '../components/SamplesSection';

const MarketPage = () => {
  const {
    featuresSection,
    customCabinetryData,
    ourProcess,
    samplesSection,
    services,
    visionSection,
    specialtiesSection,
  } = config?.marketPage || {};

  console.log(samplesSection," samplesSection");

  return (
    <div>
      <FeaturesSection section={featuresSection} />
      <CustomCabinetry customCabinetryData={customCabinetryData} />
      <OurProcess ourProcess={ourProcess} />
      <SamplesSection title={samplesSection?.title} images={samplesSection?.images} />
      <SpecialtiesSection data={specialtiesSection} />
      <MarketServices data={services} />
      <VisionSection data={visionSection} />
    </div>
  );
};

export default MarketPage;
