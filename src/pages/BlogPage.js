// pages/BlogPage.jsx
import React from 'react';
import config from '../config/config.json';
import BlogHeroSection from '../components/BlogHeroSection';
import BlogStoriesSection from '../components/BlogStoriesSection';

const BlogPage = () => {
  const blogData = config.pages.blogPage;
  const heroSectionData = blogData?.hero;
  const blogStoriesSectionData = blogData?.latestStories;

  return (
    <>
      <BlogHeroSection heroSectionData={heroSectionData} />
      <BlogStoriesSection blogStoriesSectionData={blogStoriesSectionData} />
    </>
  );
};

export default BlogPage;
