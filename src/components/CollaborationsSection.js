import React from 'react';

const CollaborationsSection = ({ collaboration }) => {
    return (
        <div className="pt-12 text-white px-4 flex flex-col items-center mb-10 bg-[#061233]">
            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-2 md:mb-12 font-josefin">
                COLLABORATIONS
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 max-w-7xl w-full ">
                {collaboration.map((item, index) => (
                    <div
                        key={index}
                        className="p-8 h-full flex flex-col justify-between border"
                    >
                        {item.image ? (
                            <img
                                src={item.image}
                                alt={`Collaboration ${index + 1}`}
                                className="w-full object-cover mb-3 rounded h-[200px]"
                            />
                        ) : item.text ? (
                            <p className="text-sm leading-snug flex items-center justify-center h-full text-center">
                                {item.text}
                            </p>
                        ) : null}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CollaborationsSection;
