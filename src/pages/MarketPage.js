import React from 'react';
import config from '../config/config.json';
import FeaturesSection from '../components/market/FeaturesSection';
import CustomCabinetry from '../components/CustomCabinetry';
import VisionSection from '../components/VisionSection';
import MarketServices from '../components/MarketServices';
import SpecialtiesSection from '../components/SpecialtiesSection';
import SamplesSection from '../components/SamplesSection';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';



const MarketPage = () => {
  const {
    featuresSection,
    customCabinetryData,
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
      <AnimatedSection>
        <CustomCabinetry customCabinetryData={customCabinetryData} />
      </AnimatedSection>
      <AnimatedSection>
        <SamplesSection title={samplesSection?.title} images={samplesSection?.images} />
      </AnimatedSection>
      <AnimatedSection>
        <div id="specialties" className="md:pt-12 pt-12">
          <SpecialtiesSection data={specialtiesSection} />
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <MarketServices data={services} />
      </AnimatedSection>
      <AnimatedSection>
        <VisionSection data={visionSection} />
      </AnimatedSection>
    </div>
  );
};

export default MarketPage;
