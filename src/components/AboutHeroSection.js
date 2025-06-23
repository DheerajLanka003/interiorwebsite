import React from "react";

const AboutHeroSection = ({ heroSection }) => {
  const { title, subtitle, backgroundImage, buttonText } = heroSection || {};

  return (
    <section className="min-h-screen flex items-center px-6 md:px-20" style={{ backgroundImage:  `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="grid md:grid-cols-2 items-center w-full max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="space-y-6 text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest animate-slide-in">
            {title}
          </h1>
          <p className="text-lg md:text-xl leading-relaxed animate-fade-in delay-500 max-w-md">
            {subtitle}
          </p>
          {buttonText && (
            <button className="bg-black text-white px-6 py-3 font-medium rounded hover:bg-gray-800 transition">
              {buttonText}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;
