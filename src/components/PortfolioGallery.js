import React from 'react';

const PortfolioGallery = ({ data }) => {
  const { title, designers = [] } = data || {};

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Section Title */}
      <div className="mb-10 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold uppercase tracking-wider text-white">
          {title}
        </h2>
      </div>

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:grid-cols-6 lg:grid-rows-9 lg:h-[120vh] p-4">
        {designers.map((designer, index) => {
          let className =
            'w-full h-[240px] sm:h-[280px] md:h-[320px] lg:h-full ';

          // Responsive layout rules (only affect lg and above)
          switch (index) {
            case 0:
              className += ' lg:col-span-2 lg:row-span-3';
              break;
            case 1:
              className += ' lg:col-span-4 lg:row-span-3 lg:col-start-3';
              break;
            case 2:
              className +=
                ' lg:col-span-2 lg:row-span-3 lg:col-start-3 lg:row-start-4';
              break;
            case 3:
              className +=
                ' lg:col-span-2 lg:row-span-3 lg:col-start-5 lg:row-start-4';
              break;
            case 4:
              className +=
                ' lg:col-span-2 lg:row-span-6 lg:col-start-1 lg:row-start-4';
              break;
            case 5:
              className +=
                ' lg:col-span-4 lg:row-span-3 lg:col-start-3 lg:row-start-7';
              break;
            default:
              break;
          }

          return (
            <div
              key={index}
              className={`group border-4 border-transparent overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-white/20 relative ${className}`}
            >
              <img
                src={designer.image}
                alt={designer.alt || `Interior design image ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-4">
                <h3 className="text-xl md:text-2xl font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {designer.alt}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PortfolioGallery;
