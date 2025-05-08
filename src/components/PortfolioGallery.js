import React from 'react';

const PortfolioGallery = () => {
  const designers = [
    { name: "", image: "images/port1.png" },
    { name: "", image: "images/port2.png" },
    { name: "", image: "images/port3.png" },
    { name: "", image: "images/port4.png" },
    { name: "", image: "images/port5.png" },
    { name: "Minimalist Design", image: "images/port6.png" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-5xl font-bold uppercase tracking-wider text-white">
          GALLERY
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 auto-rows-[240px]">
        {designers.map((designer, index) => (
          <div
            key={index}
            className={`group rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-white/20 relative
              ${index === 0 || index === 7 ? "md:col-span-2 md:row-span-2" : ""}
              ${index === 3 || index === 4 ? "md:col-span-2" : ""}
            `}
          >
            <img
              src={designer.image}
              alt={designer.name || `designer-${index}`}
              className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
              <h3 className="text-2xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                {designer.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioGallery;
