// src/components/ArtsPage.js
import React from 'react';

function ArtsPage() {
  return (
    <div className="bg-gradient-to-b from-gray-800 to-blue-900 min-h-screen text-white">
      {/* Top Section */}
      <div className="container mx-auto py-8">
        <h1 className="text-4xl font-bold text-center uppercase tracking-widest">ARTS</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

          {/* Left Section - Text and Images */}
          <div className="relative">
            <div className="absolute top-0 left-0 p-4 text-sm w-3/4">
              <p>I'm a paragraph. Click here to add your own text and edit me. It's easy. Just click "Edit Text" or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page. I'm a great place for you to tell a story and let your users know a little more about you.</p>
            </div>

            <div className="relative mt-32">
              <div className="absolute bottom-0 left-0 grid grid-cols-2 gap-2 w-3/4 ">
                <img
                  src="https://placehold.co/200x150" // Replace with your image
                  alt="Image 1"
                  className="shadow-md rounded-md"
                />
                <img
                  src="https://placehold.co/150x100" // Replace with your image
                  alt="Image 2"
                  className="shadow-md rounded-md"
                />
                 <img
                  src="https://placehold.co/150x100" // Replace with your image
                  alt="Image 3"
                  className="shadow-md rounded-md"
                />
                 <img
                  src="https://placehold.co/150x100" // Replace with your image
                  alt="Image 4"
                  className="shadow-md rounded-md"
                />
              </div>
            </div>
          </div>

          {/* Right Section - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <img
                  src="https://placehold.co/200x250" // Replace with your image
                  alt="Image 3"
                  className="shadow-md rounded-md"
                />

              </div>
              <div className="relative">
                <img
                  src="https://placehold.co/200x250" // Replace with your image
                  alt="Image 4"
                  className="shadow-md rounded-md"
                />

              </div>
            </div>
            <div className="relative mt-2">
              <div className="relative">
                <img
                  src="https://placehold.co/400x200" // Replace with your image
                  alt="Image 5"
                  className="shadow-md rounded-md"
                />
              </div>
            </div>
             <div className="relative mt-2">
              <div className="relative">
                <img
                  src="https://placehold.co/400x200" // Replace with your image
                  alt="Image 6"
                  className="shadow-md rounded-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

       {/* Bottom Section */}
       <div className="container mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

          {/* Left Section - Text and Images */}
           <div className="relative">
            <div className="relative">
              <div className="absolute bottom-0 left-0 grid grid-cols-2 gap-2 w-3/4 ">
                <img
                  src="https://placehold.co/200x150" // Replace with your image
                  alt="Image 7"
                  className="shadow-md rounded-md"
                />
                <img
                  src="https://placehold.co/150x100" // Replace with your image
                  alt="Image 8"
                  className="shadow-md rounded-md"
                />
                 <img
                  src="https://placehold.co/150x100" // Replace with your image
                  alt="Image 9"
                  className="shadow-md rounded-md"
                />
                 <img
                  src="https://placehold.co/150x100" // Replace with your image
                  alt="Image 10"
                  className="shadow-md rounded-md"
                />
              </div>
            </div>
          </div>

          {/* Right Section - Images */}
          <div className="relative">
            <div className="absolute top-0 right-0 p-4 text-sm w-3/4">
              <p>I'm a paragraph. Click here to add your own text and edit me. It's easy. Just click "Edit Text" or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page. I'm a great place for you to tell a story and let your users know a little more about you.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default ArtsPage;