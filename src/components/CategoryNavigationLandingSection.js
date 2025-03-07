import React from "react";

const CategoryNavigationLandingSection = () => {
  const handleItemClick = (category) => {
    console.log(`Selected category: ${category}`);
  };

  const categories = [
    {
      iconUrl:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/195c8d05d7f55dd3a48b8a98f338823b99204138",
      altText: "Sofa",
      label: "Furniture",
      category: "furniture",
    },
    {
      iconUrl:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/8847e0f9c1df405695e2fe0b896ce0ed97ccb724",
      altText: "Chandelier",
      label: "Lightings",
      category: "lighting",
    },
    {
      iconUrl:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/cd8853476493e946fa6fdf7cd3b2d8fc0dcceb6c",
      altText: "Landscaping",
      label: "Landscaping",
      category: "landscaping",
    },
    {
      iconUrl:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/49a08be502fac000f2d7a6974810cbfbe4f8cf5d",
      altText: "Single Bed",
      label: "Bedroom Makeover",
      category: "bedroom",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto relative bottom-12">
      <nav className="flex items-center justify-center gap-36 px-24 py-11 mx-auto my-0 rounded-lg border-b border-solid shadow-sm bg-white bg-opacity-40 border-b-black  max-md:flex-wrap max-md:gap-8 max-md:px-12 max-md:py-8 max-sm:p-5">
        {categories.map(({ iconUrl, altText, label, category }) => (
          <button
            key={category}
            role="button"
            aria-label={`Select ${label} category`}
            onClick={() => handleItemClick(category)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                handleItemClick(category);
              }
            }}
            className="flex flex-col items-center gap-10"
          >
            <img
              src={iconUrl}
              alt={altText}
              className="shrink-0 h-[90px] w-[90px]"
            />
            <span className="text-2xl text-center text-black max-sm:text-xl">
              {label}
            </span>
          </button>
        ))}
      </nav>
    </section>
  );
};

export default CategoryNavigationLandingSection;
