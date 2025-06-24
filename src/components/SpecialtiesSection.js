import React from "react";

const SpecialtiesSection = ({ data }) => {
  const { title, items = [] } = data || {};

  return (
    <section className="bg-white py-8 sm:py-10 md:py-12 lg:py-16">
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900">
            {title || "Specialties"}
          </h2>
        </div>

        <div className="bg-white rounded-xl py-8 md:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-y-10 gap-x-6 md:gap-x-8 lg:gap-x-10">
            {items.map((item, idx) => (
              <div
                key={item.id || idx}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 transition-transform hover:scale-[1.02] duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title || "Item"}
                  loading="lazy"
                  className="w-34 h-20 md:w-24 md:h-24 lg:w-48 lg:h-48 object-contain"
                />
                <div className="text-center sm:text-left pt-6">
                  <h3 className="text-base md:text-lg font-semibold text-black mb-1">
                    {item.title || "Untitled"}
                  </h3>
                  <p className="text-sm md:text-base text-black">
                    {item.description || "No description available."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesSection;
