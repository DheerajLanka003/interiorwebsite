import React from 'react';
import config from '../config/config.json';
import PromotionsSection from '../components/PromotionsSection';
import DecorSection from '../components/DecorSection';
import DecorProductsSection from '../components/DecorProductsSection';
import WhyWeSection from '../components/WhyWeSection';

const DecorPage = () => {
  const decorData = config.pages.decorPage;

  return (
    <>
      {decorData?.hero && (
        <DecorSection
          title={decorData.hero.title}
          description={decorData.hero.description}
          image={decorData.hero.image}
        />
      )}

      {decorData?.promotions && (
        <PromotionsSection
          heading={decorData.promotions.heading}
          items={decorData.promotions.items}
        />
      )}

      {decorData?.decorSection && <DecorProductsSection />}

      {decorData?.whyWeSection && (
        <WhyWeSection
          title={decorData.whyWeSection.title}
          description={decorData.whyWeSection.description}
        />
      )}
    </>
  );
};

export default DecorPage;
