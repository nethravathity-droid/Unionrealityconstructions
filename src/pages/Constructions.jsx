import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import Houses from "../components/Houses";
import Interiors from "../components/Interiors";
const packages = [
  {
    name: "Silver",
    price: "₹1900 / sqft",
    features: [
      "Standard materials",
      "Basic interiors",
      "1 Year Warranty",
      "Simple elevation",
    ],
  },
  {
    name: "Gold",
    price: "₹2400 / sqft",
    features: [
      "Premium materials",
      "Modular kitchen",
      "2 Years Warranty",
      "Modern elevation",
    ],
    highlight: true,
  },
  {
    name: "Diamond",
    price: "₹2900 / sqft",
    features: [
      "High-end materials",
      "Designer interiors",
      "3 Years Warranty",
      "Luxury elevation",
    ],
  },
  {
    name: "Platinum",
    price: "₹3400 / sqft",
    features: [
      "Top-grade materials",
      "Fully customized interiors",
      "5 Years Warranty",
      "Ultra luxury elevation",
    ],
  },
];

const fadeLeft = {
  hidden: { opacity: 0, x: -80 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9 } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 80 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const steps = [
  { title: "Enquire", desc: "Client connects with us for project discussion." },
  { title: "Quotation", desc: "Detailed cost estimation is provided." },
  { title: "Booking Form", desc: "Project booking and confirmation." },
  { title: "Architect Interaction", desc: "Design discussion with architects." },
  { title: "Structural Design", desc: "Engineering and structure planning." },
  { title: "Plan Approval", desc: "Government approvals & permissions." },
  { title: "Agreement", desc: "Final contract and documentation." },
  { title: "Concepts & Plans", desc: "Design concepts and final layouts." },
  { title: "Bhoomi Pooja", desc: "Ground-breaking ceremony." },
  { title: "Work Starts", desc: "Construction begins." },
  { title: "Quality Check", desc: "Strict quality inspections." },
  { title: "Handover", desc: "Project delivered to client." },
];


export default function InteriorSection() {
  return (
    <div className="bg-[#F8F5F0] text-[#1A1A1A] overflow-hidden">

      {/* 🔶 HERO INTERIOR */}
      <section className="relative h-screen flex items-center justify-center">

        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0A1F44]/60"></div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="text-center z-10 px-6"
        >
          <h1 className="text-4xl md:text-7xl font-semibold text-[#C9A646] tracking-wide">
            Luxury Interior Design
          </h1>

          <p className="mt-4 text-gray-200 text-sm md:text-lg">
            Transforming spaces into elegant living experiences
          </p>
        </motion.div>
      </section>

      {/* 🔶 SLIDING CONTENT */}
      <section className="py-20 px-6 md:px-20 bg-white">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
          >
            <h2 className="text-3xl md:text-5xl text-[#0A1F44] mb-6">
              Modern Living Interiors
            </h2>

            <p className="text-gray-600 leading-relaxed">
              We design interiors that blend elegance, comfort, and functionality.
              From modular kitchens to luxury living rooms, every detail is crafted
              with precision and premium materials.
            </p><br/>
          <Link
            to="/Interiors" className="mt-6 px-6 py-3 bg-[#C9A646] text-white rounded-full hover:opacity-90 transition"
            >
            Explore Designs
          </Link>
 
          </motion.div>

          <motion.img
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d"
            className="rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* 🔶 SERVICES GRID */}
      <section className="py-20 bg-[#0A1F44] text-white text-center px-6 md:px-20">

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="text-3xl md:text-4xl text-[#C9A646] mb-12"
        >
          Interior Services
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            "Modular Kitchen",
            "Wardrobe Design",
            "False Ceiling",
            "Lighting Design",
            "Living Room Interiors",
            "Bedroom Interiors",
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl"
            >
              {item}
            </motion.div>
          ))}

        </div>
      </section>

      <Interiors/>
 <Houses/>
      {/* 🔶 IMAGE SLIDER STYLE GRID */}
      <br/>
  <section className="relative py-28 px-6 md:px-20 bg-[#0A1F44] overflow-hidden">

      {/* 🔶 TITLE */}
      <h2 className="text-center text-3xl md:text-5xl text-[#C9A646] mb-20">
        Construction Timeline
      </h2>

      <div className="relative max-w-5xl mx-auto">

        {/* 🔥 CENTER LINE */}
        <div className="absolute left-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-[#C9A646] to-transparent"></div>

        {/* 🔶 STEPS */}
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            className={`mb-16 flex items-center ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >

            {/* CONTENT CARD */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-full md:w-[45%] bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-lg transition"
            >

              <h3 className="text-[#C9A646] text-lg font-semibold mb-2">
                {step.title}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                {step.desc}
              </p>

            </motion.div>

            {/* 🔶 DOT */}
            <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 bg-[#C9A646] rounded-full border-4 border-[#0A1F44] shadow-lg"></div>

          </motion.div>
        ))}

      </div>
    </section>

       <section className="py-24 px-6 md:px-20 bg-[#0A1F44] text-white">

      {/* 🔶 TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center text-3xl md:text-5xl text-[#C9A646] mb-16"
      >
        Construction Packages
      </motion.h2>

      {/* 🔶 GRID */}
      <div className="grid md:grid-cols-4 gap-8">

        {packages.map((pkg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.6 }}
            className={`relative rounded-2xl p-6 backdrop-blur-md border ${
              pkg.highlight
                ? "bg-[#C9A646] text-black scale-105 shadow-2xl"
                : "bg-white/10 border-white/20"
            }`}
          >

            {/* 🔥 BEST TAG */}
            {pkg.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-4 py-1 rounded-full">
                MOST POPULAR
              </div>
            )}

            {/* NAME */}
            <h3 className="text-xl font-semibold tracking-wide">
              {pkg.name}
            </h3>

            {/* PRICE */}
            <p className="text-2xl font-bold mt-3">
              {pkg.price}
            </p>

            {/* FEATURES */}
            <ul className="mt-6 space-y-3 text-sm">
              {pkg.features.map((f, idx) => (
                <li key={idx}>✔ {f}</li>
              ))}
            </ul>

            {/* CTA */}
            <button
              className={`mt-8 w-full py-3 rounded-full font-semibold transition ${
                pkg.highlight
                  ? "bg-black text-white hover:opacity-90"
                  : "bg-[#C9A646] text-black hover:bg-[#b8953a]"
              }`}
            >
              Get Quote
            </button>

          </motion.div>
        ))}
      </div>

      {/* 🔶 COMPARISON LINE */}
      <div className="mt-16 text-center text-gray-300 text-sm">
        Compare features & choose the best package for your dream home.
      </div>

    </section>

      {/* 🔶 CTA */}
      <section className="py-20 bg-[#C9A630] text-center text-white">

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="text-3xl md:text-5xl mb-6"
        >
          Design Your Dream Interior
        </motion.h2>

        <p className="mb-6">
          Get customized interior solutions with premium finish.
        </p>

        <button className="px-8 py-3 bg-[#0A1F44] rounded-full">
          Get Free Consultation
        </button>
      </section>

    </div>
  );
}