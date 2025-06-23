import React from "react";

const BlogHeroSection = ({ heroSectionData}) => {
  const {image, title, subtitle} = heroSectionData;
  console.log(heroSectionData,"data")
  return (
    <div className="relative w-full h-screen mt-2 bg-[#030c26]">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center">
        <div className="max-w-md bg-[#020B23] text-white p-14 ml-40 shadow-lg">
          <h2 className="text-[34px] font-bold mb-6 font-Josefin Sans leading-snug">
            {title}
          </h2>
          <p className="text-[20px] leading-relaxed whitespace-pre-line">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogHeroSection;

