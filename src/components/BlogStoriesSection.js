import React from "react";
import BlogStoryCard from "./BlogStoryCard";

const BlogStoriesSection = ({ blogStoriesSectionData }) => {
  const { heading, stories } = blogStoriesSectionData;

  return (
    <section className="bg-[#061233] py-16 px-4 text-center">
      <h2 className="text-white text-2xl font-semibold mb-12">{heading}</h2>

      {/* 7xl container & two‑column grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {stories.map((story) => (
          <BlogStoryCard key={story.id} {...story} />
        ))}
      </div>

      {/* “View More” button */}
      <button className="mt-12 bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
        View More
      </button>
    </section>
  );
};

export default BlogStoriesSection;

