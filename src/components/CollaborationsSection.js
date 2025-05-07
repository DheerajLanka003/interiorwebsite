import React from 'react';
import Collabdata from "../data/Collabdata.json";

const CollaborationsSection = () => {
    return (
        <div className="min-h-screen py-4 text-white px-4 flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-2 md:mb-12 font-josefin">
               COLLABORATIONS
            </h2>

            <div className="p-2 grid grid-cols-2 md:grid-cols-4 max-w-7xl w-full">
                {Collabdata.imagegallery[0].collaboration.map((item, index) => (
                    <div
                        key={index}
                        className="p-8 h-full flex flex-col justify-between border"
                    >
                        {item.image && (
                            <img
                                src={item.image}
                                alt={`Decor ${index + 1}`}
                                className="w-full object-cover mb-3 rounded h-[200px]"
                            />
                        )}
                        {item.text && (
                            <p className="text-sm leading-snug flex items-center justify-center h-full">
                                {item.text}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CollaborationsSection;
