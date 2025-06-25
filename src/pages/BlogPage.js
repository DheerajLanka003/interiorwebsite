// pages/BlogPage.jsx
import React from 'react';
import config from '../config/config.json';
import BlogHeroSection from '../components/BlogHeroSection';
import BlogStoriesSection from '../components/BlogStoriesSection';

const BlogPage = () => {
  const blogData = config?.blogPage;
  const heroSectionData = blogData?.hero;
  const blogStoriesSectionData = blogData?.latestStories;

  return (
  <div className='bg-[#061233]'>
      <BlogHeroSection heroSectionData={heroSectionData} />
      <BlogStoriesSection blogStoriesSectionData={blogStoriesSectionData} />
  </div>
  );
};

export default BlogPage;
