import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const AboutSlider = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    arrows: false,
    responsive: [
      {
        breakpoint: 1280, // screens < 1280px
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024, // screens < 1024px
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640, // screens < 640px (mobile)
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const slides = [
    {
      name: "Plant Pot",
      image: "/plantpot.png",
      alt: "Plant Pot",
    },
    {
      name: "Wall Design",
      image: "/wall-design.png",
      alt: "Wall Design",
    },
    {
      name: "landscape",
      image: "/landscape.jpg",
      alt: "landscape",
    },
    {
      name: "Mirror Deco",
      image: "mirror-deco.jpg",
      alt: "Mirror Deco",
    },
  ];

  return (
    <div className="slider-container max-w-7xl mx-auto text-white px-4 pt-12 text-center">
      <h2 className="text-4xl pb-10 font-bold">NEW IN</h2>
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="">
            {" "}
            {/* Padding adds spacing */}
            <div className="flex flex-col h-[300px] px-10 overflow-hidden">
              <img
                src={slide.image}
                alt={`Slide ${slide.alt}`}
                className="w-full h-full object-fit rounded-lg"
              />
            </div>
            <div className="w-full text-center py-4">
              <h3 className="text-2xl text-white">{slide.name}</h3>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AboutSlider;
