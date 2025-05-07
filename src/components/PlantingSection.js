import React from "react";
import marketData from "../data/Marketdata.json";

const PlantingSection = () => {
    return (
        <section className=" text-white px-4 pt-14">
            <h2 className="text-center text-2xl md:text-3xl font-semibold mb-10">
                PLANTING
            </h2>
            <div className="flex flex-col gap-16 items-center">
                {marketData.planting.map((item, index) => (
                    <div
                        key={index}
                        className="w-full max-w-4xl flex flex-col md:flex-row items-center md:items-start md:gap-24"
                    >
                        {item.image && (
                            <img
                                src={item.image}
                                alt={`planting-${index}`}
                                className="w-[240px] md:w-[300px] rounded shadow-md"
                            />
                        )}
                        {item.text && (
                            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-center md:text-left mt-8 md:mt-0">
                                {item.text}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </section>

    );
};

export default PlantingSection;
