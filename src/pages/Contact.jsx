import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-[#0A1F44] text-white min-h-screen">

      {/* HEADER */}
      <div className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C9A646]/20 via-transparent to-[#C9A646]/20 blur-3xl"></div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-wide bg-gradient-to-r from-[#C9A646] to-[#E5C76B] bg-clip-text text-transparent">
          Contact Us
        </h1>

        <p className="mt-4 text-gray-300">
          Connect with us for premium living experiences
        </p>
      </div>

      {/* MAIN */}
      <div className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10">

        {/* LEFT - FORM */}
        <div className="bg-white/10 backdrop-blur-lg border border-[#C9A646]/30 p-8 rounded-xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-6 text-[#C9A646]">
            Get in Touch
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-transparent border border-gray-400/40 p-3 rounded focus:outline-none focus:border-[#C9A646]"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border border-gray-400/40 p-3 rounded focus:outline-none focus:border-[#C9A646]"
            />

<input
  type="tel"
  placeholder="Phone Number"
  pattern="[6-9]{1}[0-9]{9}"
  maxLength="10"
  required
              className="w-full bg-transparent border border-gray-400/40 p-3 rounded focus:outline-none focus:border-[#C9A646]"
/>
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full bg-transparent border border-gray-400/40 p-3 rounded focus:outline-none focus:border-[#C9A646]"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-full font-semibold text-black 
              bg-gradient-to-r from-[#C9A646] to-[#E5C76B]
              shadow-[0_0_15px_rgba(201,166,70,0.6)]
              hover:shadow-[0_0_25px_rgba(201,166,70,1)]
              transition"
            >
              Submit Inquiry
            </button>
          </form>
        </div>

        {/* RIGHT - INFO */}
        <div className="space-y-6">

          <h2 className="text-2xl font-semibold text-[#C9A646]">
            Our Office
          </h2>

          {/* Location */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-full 
              bg-gradient-to-br from-[#C9A646] to-[#E5C76B] text-black shadow-lg">
              <FaMapMarkerAlt />
            </div>
            <p className="text-gray-300">
              Huskur Rd, Makali, Bengaluru 562162 <br />
              Karnataka, India
            </p>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-full 
              bg-gradient-to-br from-[#C9A646] to-[#E5C76B] text-black shadow-lg">
              <FaPhoneAlt />
            </div>
            <a href="tel:+918217341627" className="text-gray-300 hover:text-white transition">
              +91 82173 41627
            </a>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full 
              bg-gradient-to-br from-[#C9A646] to-[#E5C76B] text-black shadow-lg">
              <FaEnvelope />
            </div>
            <a
              href="mailto:sales@unionrealityandconstructions.com"
              className="text-gray-300 break-all text-sm hover:text-white transition"
            >
              sales@unionrealityandconstructions.com
            </a>
          </div>

          {/* MAP (FIXED) */}
          <div className="w-full h-64 rounded-xl overflow-hidden border border-[#C9A646]/30 shadow-lg">
            <iframe
              title="location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.4550623590944!2d77.45308659999999!3d13.0703208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae25000e17b6b1%3A0x3ace6d2e624dbb32!2sUnion%20Reality%20and%20Constructions!5e0!3m2!1sen!2sin!4v1777201664262!5m2!1sen!2sin"
              
            ></iframe>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Contact;