import React from "react";
import config from "../config/config.json";

const DecorProductsSection = () => {
  const { title, products } = config.pages.decorPage.decorSection;

  return (
    <section className="bg-[#010822] py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="flex items-center mb-10">
          <h2 className="text-white text-2xl sm:text-3xl font-semibold mr-6 whitespace-nowrap">
            {title}
          </h2>
          <div className="flex-grow h-[2px] bg-white rounded" />
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-6">
          {products.map((product, index) => {
            // Determine span based on index for larger screens
            let baseColSpan = "col-span-12"; // fallback on mobile
            let lgColSpan = "lg:col-span-3"; // square default

            if (index === 2 || index === 3) {
              lgColSpan = "lg:col-span-6"; // rectangular
            }

            return (
              <div
                key={index}
                className={`${baseColSpan} ${lgColSpan} bg-white rounded-md overflow-hidden shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-transform duration-300`}
              >
                <img
                  src={product.image}
                  alt={product.alt || product.title}
                  className="w-full h-56 sm:h-64 md:h-72 object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DecorProductsSection;
