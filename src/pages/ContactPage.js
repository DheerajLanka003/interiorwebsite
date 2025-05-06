import React from "react";

const ContactPage = () => {
  return (
    <div className="bg-[#020B23] text-white min-h-screen px-4 py-28">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[44px] font-bold font-Josefin Sans text-center mb-8 mt-10">GET IN TOUCH</h2>
        <p className="text-start mb-12 max-w-2xl font-Josefin Sans font-sm mt-8 mx-auto">
          I'm a paragraph. Click here to add your own text and edit me. It's easy.
          Just click "Edit Text" or double click me to add your own content and
          make changes to the font.
        </p>

        <div className="grid md:grid-cols-2 gap-0 border border-gray-500 rounded overflow-hidden bg-[#1c2233]">
          {/* Left Side */}
          <div className="bg-gray-500 text-white p-8">
            <h3 className="text-xl font-semibold mb-4 mt-12">Customer Service</h3>
            <p className="mb-4">
              I'm a paragraph. Click here to add your own text and edit me. It's easy. 
              Just click “Edit Text” or double click me to add your own content and 
              make changes to the font. I'm a great place for you to tell a story and 
              let your users know a little more about you.
            </p>
            <p className="font-semibold mt-10">Tel: <span className="font-Josefin Sans">123-456-7890</span></p>
            <p className="font-semibold">Email: <span className="font-Josefin Sans">info@my-domain.com</span></p>
          </div>

          {/* Right Side - Form */}
          <form className="p-8 space-y-4 text-white font-Josefin Sans">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm">First Name*</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm">Last Name*</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm">E-mail*</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm">Phone</label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm">Type Your Message here</label>
              <textarea
                rows="4"
                className="w-full px-3 py-2 border border-white bg-transparent rounded text-white"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-300 text-black font-semibold py-2 rounded hover:bg-gray-400 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
