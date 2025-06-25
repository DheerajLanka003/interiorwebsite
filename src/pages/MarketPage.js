import React from 'react';
import config from '../config/config.json';
import FeaturesSection from '../components/market/FeaturesSection';
import CustomCabinetry from '../components/CustomCabinetry';
import OurProcess from '../components/OurProcess';
import VisionSection from '../components/VisionSection';
import MarketServices from '../components/MarketServices';
import SpecialtiesSection from '../components/SpecialtiesSection';
import SamplesSection from '../components/SamplesSection';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';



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


  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <div className='bg-[#061233]'>
      <FeaturesSection section={featuresSection} />
      <CustomCabinetry customCabinetryData={customCabinetryData} />
      {/* <OurProcess ourProcess={ourProcess} /> */}
      <SamplesSection title={samplesSection?.title} images={samplesSection?.images} />
      <div id="specialties" className="md:pt-6">
        <SpecialtiesSection data={specialtiesSection} />
      </div>
      <MarketServices data={services} />
      <VisionSection data={visionSection} />
    </div>
  );
};

export default MarketPage;
