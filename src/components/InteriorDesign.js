import React from "react";

const InteriorDesign = () => {
    return (
        <section className="relative bg-[#020B23] text-white py-20 overflow-hidden">
            {/* Title */}
            <h2 className="text-center text-3xl md:text-4xl font-bold mb-12 z-10 relative">
                INTERIOR DESIGN
            </h2>

            {/* Background rectangles */}
            <div className="absolute z-0 hidden md:block">
                <div
                    className="absolute bg-[#D9D9D96B]"
                    style={{ width: "878px", height: "350px", left: "130px" }}
                />
                <div
                    className="absolute bg-[#D9D9D96B]"
                    style={{ width: "644px", height: "350px", top: "400px", left: "800px" }}
                />
            </div>

            {/* Main content */}
            <div className="relative z-10 max-w-6xl mx-auto px-4">
                {/* Top layout: Text + [Image 1][Image 2] */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
                    {/* Images */}
                    <div className="pt-10 md:pt-44 md:ml-20 w-full md:w-auto">
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <img
                                src="/interior1.jpg"
                                alt="Interior 1"
                                className="w-full md:w-[400px] h-[300px] object-cover shadow-lg"
                            />
                            <img
                                src="/interior2.jpg"
                                alt="Interior 2"
                                className="w-full md:w-[400px] h-[300px] object-cover shadow-lg"
                            />
                        </div>
                    </div>

                    {/* Paragraph */}
                    <div className="max-w-[300px] w-full text-sm leading-relaxed mx-auto md:mx-0">
                        I’m a paragraph. Click here to add your own text and edit me. It’s easy.
                        Just click “Edit Text” or double click me to add your own content and
                        make changes to the font. Feel free to drag and drop me anywhere you like
                        on your page. I’m a great place for you to tell a story and let your users
                        know a little more about you.
                    </div>
                </div>

                {/* Bottom layout: [Text][Image 3][Image 4] */}
                <div className="flex flex-col md:flex-row justify-center items-start gap-10 px-2">
                    <div className="max-w-[300px] w-full text-sm leading-relaxed mx-auto md:mx-0">
                        I’m a paragraph. Click here to add your own text and edit me. It’s easy.
                        Just click “Edit Text” or double click me to add your own content and
                        make changes to the font. Feel free to drag and drop me anywhere you like
                        on your page. I’m a great place for you to tell a story and let your users
                        know a little more about you.
                    </div>
                    <img
                        src="/interior3.jpg"
                        alt="Interior 3"
                        className="w-full md:w-[400px] h-[300px] object-cover shadow-lg"
                    />
                    <img
                        src="/interior4.jpg"
                        alt="Interior 4"
                        className="w-full md:w-[400px] h-[300px] object-cover shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
};

export default InteriorDesign;
