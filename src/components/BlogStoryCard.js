import React from "react";

const BlogStoryCard = ({ image, name, description }) => {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-md border border-gray-700 group">
      {/* Background Image */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Optional dark hover overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Right-aligned content */}
      <div className="relative z-10 h-full w-full flex items-start justify-end p-6">
        <div className="text-white text-right max-w-[50%]">
          <h3 className="text-base font-semibold mb-1">{name}</h3>
          <p className="text-xs leading-relaxed mb-2">{description}</p>
          {/* <button className="border border-white px-3 py-1 text-xs hover:bg-white hover:text-black transition">
            More
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default BlogStoryCard;
