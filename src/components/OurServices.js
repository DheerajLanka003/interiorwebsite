import React from "react";

const OurServices = ({ services = [] }) => {
    return (
        <section className="bg-[#061233] text-white py-6 md:py-10 ">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-center text-2xl font-bold font-josefin mb-8">OUR SERVICES</h2>
                <div className="md:space-y-4">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`flex flex-col md:flex-row ${index % 2 !== 0 ? "md:flex-row-reverse items-center" : "flex items-center"
                                }  gap-8 md:gap-24 p-8 md:p-4 `}
                        >
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-[350px] h-[200px] object-cover rounded-md"
                            />
                            <div className="text-left md:text-left max-w-xl">
                                <h3 className="text-lg mb-2 md:mb-4 ">{service.title}</h3>
                                <p className="text-sm font-thin text-gray-300">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurServices;
