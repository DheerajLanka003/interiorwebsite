import React from "react";

const AtSetSpaceLandingSection = () => {
  const designers = [
    {
      name: "Elegant Fashion",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050",
    },
    {
      name: "Modern Style",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b",
    },
    {
      name: "Urban Wear",
      image: "https://images.unsplash.com/photo-1537832816519-689ad163238b",
    },
    {
      name: "Classic Couture",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
    },
    {
      name: "Street Fashion",
      image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908",
    },
    {
      name: "Minimalist Design",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050",
    },
    {
      name: "Avant Garde",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
    },
    {
      name: "Luxury Brand",
      image: "https://images.unsplash.com/photo-1537832816519-689ad163238b",
    },
  ];

  return (
    <section className="">
      <div className="max-w-7xl mx-auto ">
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-bold uppercase tracking-wider text-white">
            #ATSETSPACE
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 auto-rows-[240px]">
          {designers.map((designer, index) => (
            <div
              key={index}
              className={`group rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-white/20 relative
                            ${
                              index === 0 || index === 7
                                ? "md:col-span-2 md:row-span-2"
                                : ""
                            }
                            ${index === 3 || index === 4 ? "md:col-span-2" : ""}
                          `}
            >
              <img
                src={designer.image}
                alt={designer.name}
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
    </section>
  );
};

export default AtSetSpaceLandingSection;
