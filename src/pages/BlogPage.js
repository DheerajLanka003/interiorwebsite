// pages/BlogPage.jsx
import React from 'react';
import config from '../config/config.json';
import BlogHeroSection from '../components/BlogHeroSection';
import BlogStoriesSection from '../components/BlogStoriesSection';
import AnimatedSection from '../components/AnimatedSection';

const BlogPage = () => {
  const blogData = config?.blogPage;
  const heroSectionData = blogData?.hero;
  const blogStoriesSectionData = blogData?.latestStories;

  return (
    <div className='bg-[#061233]'>
      <AnimatedSection>
        <BlogHeroSection heroSectionData={heroSectionData} />
      </AnimatedSection>
      <AnimatedSection>
        <BlogStoriesSection blogStoriesSectionData={blogStoriesSectionData} />
      </AnimatedSection>
    </div>
  );
};

export default BlogPage;
