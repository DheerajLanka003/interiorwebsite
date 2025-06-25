import React from 'react';
import config from '../config/config.json';
import PromotionsSection from '../components/PromotionsSection';
import DecorSection from '../components/DecorSection';
import DecorProductsSection from '../components/DecorProductsSection';
import WhyWeSection from '../components/WhyWeSection';

const DecorPage = () => {
  const { hero, promotions, decorSection, whyWeSection } = config?.decorPage || {};

  return (
    <div className='bg-[#061233]'>
      <DecorSection hero={hero} />
      <PromotionsSection promotions={promotions} />
      <DecorProductsSection decorSection={decorSection} />
      <WhyWeSection whyWeSection={whyWeSection} />
    </div>
  );
};

export default DecorPage;
