import React from "react";

const InteriorDesign = ({ interiorDesignSection }) => {
    const { title, paragraphs = [], images = [] } = interiorDesignSection || {};

    return (
        <section className="relative bg-[#061233] text-white md:py-24 py-24 overflow-hidden">
            <h2 className="text-center text-3xl md:text-4xl font-bold mb-12 z-10 relative">
                {title}
            </h2>

            {/* Background Overlays */}
            <div className="absolute z-0 hidden md:block w-full">
                <div className="absolute top-0 w-[80vw] md:w-[48vw] h-[250px] md:h-[350px] bg-[#D9D9D96B]" />
                <div className="absolute top-[300px] right-0 w-[80vw] md:w-[48vw] h-[250px] md:h-[350px] bg-[#D9D9D96B]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
                {/* Section 1: Images Left, Text Right */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16">
                    {/* Images */}
                    <div className="w-full flex flex-col items-center justify-center md:pt-16 gap-8 md:items-start md:justify-start md:flex-row md:w-auto">
                        {images.slice(0, 2).map((img, index) => (
                            <img
                                key={index}
                                src={img?.src}
                                alt={img?.alt || `Interior ${index + 1}`}
                                className="w-full max-w-[320px] h-[320px] object-cover shadow-lg rounded-xl"
                                loading="lazy"
                            />
                        ))}
                    </div>

                    {/* Text */}
                    <div className="max-w-[440px] w-full text-md leading-relaxed pt-4 md:pt-24 mx-auto md:mx-0">
                        {paragraphs[0] || "Paragraph content goes here."}
                    </div>
                </div>

                {/* Section 2: Text Left, Images Right */}
                <div className="flex flex-col-reverse md:flex-row justify-center items-start gap-10">
                    {/* Text */}
                    <div className="max-w-[440px] w-full text-md leading-relaxed pt-4 md:pt-24 mx-auto md:mx-0">
                        {paragraphs[1]}
                    </div>

                    {/* Images */}
                    <div className="w-full flex flex-col items-center justify-center gap-8 md:items-start md:justify-start md:flex-row md:w-auto">
                        {images.slice(2, 4).map((img, index) => (
                            <img
                                key={index + 2}
                                src={img?.src}
                                alt={img?.alt || `Interior ${index + 3}`}
                                className="w-full max-w-[320px] h-[320px] object-cover shadow-lg rounded-xl"
                                loading="lazy"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InteriorDesign;
