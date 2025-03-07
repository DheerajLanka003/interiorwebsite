import React from "react";
import { FaBuilding, FaHome, FaHotel, FaWarehouse } from "react-icons/fa";

const HeroSection = () => {
  return (
    <div
      className="absolute w-full h-[800px] left-0 top-0 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://s3-alpha-sig.figma.com/img/2153/164d/ea81eee93716aa28a4da558985840951?Expires=1741564800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=BH3GRVBOO2i~C~ZbwAFMwZB-EQahe3QM8DQipdPdu-YFagdCZlrooi0X2Ws7o-kroKdfbC~xHFbr5IZZEO0RQ7G3XcNxZCV0iWePG0VE~gb0lrtnqcURBeaI5raZz9L0dsu05PgMed-yKKmz~TvzXZam7cR4dYKf8vq7PRDxyJYS7Al9vWBcfKvhMAX~gvWEDMAixovasmH1UYNGrKmE72t2kSKMM8opEBvIg01vKCfxGpS4~kcJukdooWyrz652-D5m3TvTg4g28ozZ6yPvcgo5FHiZvZ3aIfjCA4d9ae8w29zwkUq~cefgtOX02BLl~rIt9ZIfQLkM1m8rGnQAaA__')",
      }}
    >
      {/* Hero Text Section */}
      <h1 className="absolute left-[145px] top-[281px] w-[504px] text-white text-[64px] leading-[64px] font-semibold">
        Find Your Dream Home Today
      </h1>
      <p className="absolute left-[145px] top-[429px] w-[615px] text-white text-[20px] leading-[20px] font-semibold">
        Welcome to our real estate agency, where your dream home awaits. Browse
        our listings and find the perfect property for you.
      </p>

      {/* Buttons */}
      <div className="absolute left-[145px] top-[512px] flex gap-6">
        <button className="w-[146px] h-[52px] bg-white text-black rounded-[10px] font-semibold">
          View
        </button>
        <button className="w-[168px] h-[52px] bg-[#020B23] text-white border border-white rounded-[10px] font-semibold">
          Contact Us
        </button>
      </div>

      {/* Collection Section */}
      <div
        className="absolute w-[1240px] h-[218px] left-1/2 top-[747px] bg-white bg-opacity-44 border-b border-black shadow-md rounded-lg"
        style={{
          transform: "translateX(-50%)",
          background: "#FFFFFF70",
          borderBottom: "1px solid #000000",
          boxShadow: "0px 1px 4px 0px #00000040",
        }}
      >
        <div className="flex h-full">
          {/* Column 1 */}
          <div className="flex-1 flex flex-col justify-center items-center text-center p-4">
            <FaHome className="text-black text-[24px] mb-2" />
            <p className="text-black text-[20px] font-semibold">Category 1</p>
            <p className="text-black text-[16px]">Details here</p>
          </div>

          <div className="w-[1px] h-full bg-black"></div>

          {/* Column 2 */}
          <div className="flex-1 flex flex-col justify-center items-center text-center p-4">
            <FaBuilding className="text-black text-[24px] mb-2" />
            <p className="text-black text-[20px] font-semibold">Category 2</p>
            <p className="text-black text-[16px]">Details here</p>
          </div>

          <div className="w-[1px] h-full bg-black"></div>

          {/* Column 3 */}
          <div className="flex-1 flex flex-col justify-center items-center text-center p-4">
            <FaWarehouse className="text-black text-[24px] mb-2" />
            <p className="text-black text-[20px] font-semibold">Category 3</p>
            <p className="text-black text-[16px]">Details here</p>
          </div>

          <div className="w-[1px] h-full bg-black"></div>

          {/* Column 4 */}
          <div className="flex-1 flex flex-col justify-center items-center text-center p-4">
            <FaHotel className="text-black text-[24px] mb-2" />
            <p className="text-black text-[20px] font-semibold">Category 4</p>
            <p className="text-black text-[16px]">Details here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
