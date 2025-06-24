import React from 'react';

const CustomCabinetry = ({ customCabinetryData }) => {
    const {
        label,
        sectionHeading,
        mainTitle,
        supportingText,
        image,
        showDecorativeDots,
        description
    } = customCabinetryData;

    const BottomRightDots = () => {
        const rows = 8;
        return (
            <div className="flex flex-col gap-2 sm:gap-3">
                {Array.from({ length: rows }).map((_, rowIndex) => (
                    <div key={rowIndex} className="flex gap-2 justify-end">
                        {Array.from({ length: rows - rowIndex }).map((_, dotIndex) => (
                            <div key={dotIndex} className="w-1 h-1 bg-white rounded-full" />
                        ))}
                    </div>
                ))}
            </div>
        );
    };

    const TopLeftDots = () => {
        const rows = 8;
        return (
            <div className="flex flex-col gap-2 sm:gap-3">
                {Array.from({ length: rows }).map((_, rowIndex) => (
                    <div key={rowIndex} className="flex gap-2">
                        {Array.from({ length: rowIndex + 1 }).map((_, dotIndex) => (
                            <div key={dotIndex} className="w-1 h-1 bg-white rounded-full" />
                        ))}
                    </div>
                ))}
            </div>
        );
    };

    return (
        <section className="bg-[#020924] text-white md:py-12 px-4 sm:px-6 lg:px-12 relative">
            <div className="max-w-7xl mx-auto">
                <p className="text-sm text-white mb-2">{label}</p>
                <div className="flex flex-wrap items-center w-full mb-6 sm:mb-8">
                    <h2 className="text-lg sm:text-xl md:text-2xl tracking-widest uppercase whitespace-nowrap mr-4">
                        {sectionHeading}
                    </h2>
                    <div className="flex-1 border-b border-white"></div>
                </div>

                <div className="relative">
                    {/* Dot outside black box - Bottom Right */}
                    {showDecorativeDots && (
                        <div className="absolute -bottom-6 right-2 md:-bottom-10 md:right-0 rotate-90 z-20">
                            <BottomRightDots />
                        </div>
                    )}

                    <div className="bg-black rounded-lg p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden z-10">
                        {/* Text Section */}
                        <div className="w-full md:w-1/2 text-left space-y-4 md:space-y-6 px-2 sm:px-6 md:px-10 lg:px-14">
                            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#949494] whitespace-pre-line leading-tight">
                                {mainTitle}
                            </h3>
                            <p className="text-sm sm:text-base md:text-lg text-white mt-2">
                                {supportingText}
                            </p>
                        </div>

                        {/* Image Section */}
                        <div className="w-full md:w-1/2 flex justify-center items-center relative mt-8 md:mt-0 px-4">
                            <img
                                src={image.url}
                                alt={image.altText}
                                className="w-[200px] sm:w-[250px] md:w-[300px] h-[300px] sm:h-[350px] md:h-[400px] rounded-md shadow-lg object-cover z-10"
                            />
                            {showDecorativeDots && (
                                <div className="absolute -top-6 left-2 md:-top-8 md:left-24 rotate-90 z-0">
                                    <TopLeftDots />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="pt-10 sm:pt-14 text-center text-base sm:text-lg md:text-[16px] px-2 sm:px-6">
                    <p>{description}</p>
                </div>
            </div>
        </section>
    );
};

export default CustomCabinetry;
