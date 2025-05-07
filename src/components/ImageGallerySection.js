import React from "react";
import Collabdata from "../data/Collabdata.json";

const ImageGallerySection = () => {
    const { heading, images } = Collabdata.imagegallery[0];

    return (
        <div className="flex flex-col items-center px-4 md:px-12 lg:px-32 xl:px-48 py-16">
            {/* Section Heading */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center mb-10 text-white">
                {heading}
            </h2>

            {/* First Row */}
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 w-full mb-10">
                {/* Image 1 */}
                <img
                    src={images[0].src}
                    alt={images[0].alt}
                    className="w-full lg:w-1/2 h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] object-cover "
                />

                {/* Image 2 with background */}
                <div
                    className="w-full lg:w-1/2 flex flex-col items-center justify-center p-4 "
                    style={{ backgroundColor: images[1].background }}
                >
                    <img
                        src={images[1].src}
                        alt={images[1].alt}
                        className="w-full max-w-sm h-[180px] sm:h-[250px] md:h-[300px] object-cover mb-4"
                    />
                    <h3 className="text-center leading-tight">
                        {images[1].title.split(",").map((line, index) => (
                            <div
                                key={index}
                                className={
                                    index === 0
                                        ? "text-white text-lg sm:text-xl font-josefin"
                                        : "text-gray-300 text-2xl sm:text-3xl font-tangerine"
                                }
                            >
                                {line.trim()}
                            </div>
                        ))}
                    </h3>
                </div>
            </div>

            {/* Second Row */}
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 w-full mb-10">
                {/* Image 3 with background */}
                <div
                    className="w-full lg:w-1/2 flex flex-col items-center justify-center p-4 "
                    style={{ backgroundColor: images[2].background }}
                >
                    <img
                        src={images[2].src}
                        alt={images[2].alt}
                        className="w-full max-w-sm h-[180px] sm:h-[250px] md:h-[300px] object-cover mb-4"
                    />
                    <h3 className="text-center leading-tight">
                        {images[2].title.split(",").map((line, index) => (
                            <div
                                key={index}
                                className={
                                    index === 0
                                        ? "text-white text-lg sm:text-xl font-josefin"
                                        : "text-gray-300 text-2xl sm:text-3xl font-tangerine"
                                }
                            >
                                {line.trim()}
                            </div>
                        ))}
                    </h3>
                </div>

                {/* Image 4 */}
                <img
                    src={images[3].src}
                    alt={images[3].alt}
                    className="w-full lg:w-1/2 h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] object-cover "
                />
            </div>
        </div>
    );
};

export default ImageGallerySection;
