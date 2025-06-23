import React from "react";
import blogData from "../config/blogConfig.json";

const BlogPage = () => {
  const blog = blogData.blog;
  const storiesData = blogData.stories;

  return (
    <div className="bg-[#030c26]">
      {/* Header Section */}
      <div className="relative w-full h-screen mt-2">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center">
          <div className="max-w-md bg-[#020B23] text-white p-14 ml-40 shadow-lg">
            <h2 className="text-[34px] font-bold mb-6 font-Josefin Sans leading-snug">
              {blog.title}
            </h2>
            <p className="text-[20px] leading-relaxed whitespace-pre-line">
              {blog.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Latest Stories Section */}
      <div className="py-16 px-4 text-center">
        <h2 className="text-white text-2xl font-semibold mb-12">LATEST STORIES</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {storiesData.map((story) => (
            <div key={story.id} className="flex flex-col items-center space-y-4">
              <img
                src={story.image}
                alt={story.name}
                className="w-60 h-50 object-rounded"
              />
              <div>
                <div>
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <path fill="FFFFFF" d="M47.5,-57.6C60.9,-55.6,70.9,-40.9,69.3,-26.9C67.8,-13,54.8,0.3,47.7,13.4C40.5,26.5,39.2,39.3,32.3,45.1C25.3,50.9,12.6,49.6,2.6,46C-7.5,42.4,-14.9,36.6,-25.8,32.1C-36.7,27.6,-51.1,24.4,-55,16.8C-58.9,9.2,-52.4,-2.8,-49.6,-17.5C-46.8,-32.3,-47.7,-49.6,-40.1,-53.5C-32.5,-57.5,-16.2,-47.9,0.4,-48.5C17,-49,34,-59.6,47.5,-57.6Z" transform="translate(100 100)" />
                  </svg>
                </div>
                <h3 className="font-bold mb-2">{story.name}</h3>
                <p className="text-xs mb-4">{story.description}</p>
                <button className="bg-[#f1f1f1] text-xs px-4 py-1 rounded">
                  More
                </button>
              </div>
            </div>
          ))}
        </div>


      </div>
    </div>
  );
};

export default BlogPage;
