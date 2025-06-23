import React from 'react';
import config from '../config/config.json';
import FeaturesSection from '../components/market/FeaturesSection';

const MarketPage = () => {
  const section = config.pages?.marketPage?.featuresSection;

  return (
    <div>
      <FeaturesSection section={section} />
    </div>
  );
};

export default MarketPage;
