// import React from "react";

// const interiorDesign = [
//   {
//     text: "I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page. I’m a great place for you to tell a story and let your users know a little more about you.",
//     image: "images/portfolio1.png",
//     reverse: true,
//   },
//   {
//     text: "I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page. I’m a great place for you to tell a story and let your users know a little more about you.",
//     image: "images/portfolio2.png",
//     reverse: false,
//   },
// ];

// const InteriorDesignRow = ({ text, image, reverse = false, isFirst = false }) => (
//   <div className={`${!isFirst ? "-mt-12" : ""}`}>
//     <div
//       className={`flex flex-col md:flex-row max-w-7xl mx-auto ${reverse ? "md:flex-row-reverse" : ""
//         } items-center gap-6 md:gap-60 py-10`}
//     >
//       <div className="md:w-1/3 text-white text-sm sm:text-base max-w-md px-4">
//         {text}
//       </div>
//       <div className="md:w-1/2 flex justify-center px-8">
//         <img
//           src={image}
//           alt="interior"
//           className="w-96 h-96 sm:w-[28rem] sm:h-[28rem] lg:w-[32rem] lg:h-[32rem] object-cover rounded-xl shadow-lg"
//         />
//       </div>
//     </div>
//   </div>
// );

// const Portfolio = () => {
//   const designers = [
//     { name: "", image: "images/port1.png" },
//     { name: "", image: "images/port2.png" },
//     { name: "", image: "images/port3.png" },
//     { name: "", image: "images/port4.png" },
//     { name: "", image: "images/port5.png" },
//     { name: "Minimalist Design", image: "images/port6.png" },
//   ];

//   return (
//     <section className="relative bg-[#020B23] text-white px-8 py-20 overflow-hidden">
//       {/* Title */}
      
//       {/* Interior Design Section */}
//       <div className="relative bg-[#020B23]">
//         <div className="absolute inset-0 z-0">
//           <div className="w-full h-full bg-gradient-to-br" />
//         </div>

//         <div className="relative z-10 px-4 sm:px-8 md:px-48 lg:px-24 xl:px-32 space-y-0">
//           <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold text-center mb-10 mt-20">
//             INTERIOR DESIGN
//           </h1>
//           {interiorDesign.map((section, index) => (
//             <InteriorDesignRow
//               key={index}
//               text={section.text}
//               image={section.image}
//               reverse={section.reverse}
//               isFirst={index === 0}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Gallery Section */}
//       <div className="pt-20 max-w-7xl mx-auto">
//         <div className="mb-10 text-center">
//           <h2 className="text-5xl font-bold uppercase tracking-wider text-white">
//             GALLERY
//           </h2>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8 auto-rows-[240px]">
//           {designers.map((designer, index) => (
//             <div
//               key={index}
//               className={`group rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-white/20 relative
//                 ${index === 0 || index === 7 ? "md:col-span-2 md:row-span-2" : ""}
//                 ${index === 3 || index === 4 ? "md:col-span-2" : ""}
//               `}
//             >
//               <img
//                 src={designer.image}
//                 alt={designer.name || `designer-${index}`}
//                 className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
//                 <h3 className="text-2xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
//                   {designer.name}
//                 </h3>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
// export default Portfolio;




import React from 'react'
import InteriorDesign from '../components/InteriorDesign'
import PortfolioGallery from '../components/PortfolioGallery'

const PortfolioPage = () => {
  return (
    <div>
    <InteriorDesign/>
    <PortfolioGallery/>
    </div>
  )
}

export default PortfolioPage