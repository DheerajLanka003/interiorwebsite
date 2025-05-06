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
              <div
                className="bg-white p-2 rounded-[70%] w-64 shadow-lg relative"
                style={{ clipPath: "ellipse(60% 80% at 50% 50%)" }}
              >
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
