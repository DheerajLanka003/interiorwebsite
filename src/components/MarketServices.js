import React from 'react';

const MarketServices = ({ data }) => {
  const {
    heading,
    title,
    items = []
  } = data || {};

  return (
    <section className="bg-[#020B23] text-white py-10 px-4">
      <div className='text-2xl text-center mb-6'>{title}</div>
      <div className="max-w-7xl mx-auto">
        {heading && <h2 className="text-lg font-semibold mb-8">{heading}</h2>}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="border border-gray-600 rounded-sm p-6 flex flex-col gap-2"
            >
              <div className="text-3xl">{item.icon}</div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-md text-gray-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketServices;
