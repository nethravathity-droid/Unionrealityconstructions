import { motion } from "framer-motion";
import { FaAward, FaMedal, FaStar, FaTrophy } from "react-icons/fa";
import { FaHome, FaBuilding, FaPaintBrush, FaMapMarkedAlt } from "react-icons/fa";
import {
  FaShieldAlt,
  FaHandshake,
  FaClock,
  FaDraftingCompass,
  FaCogs,
  FaCheckCircle,
  FaProjectDiagram,
   FaUsers,
} from "react-icons/fa";

const features = [
  { title: "No Hidden Cost", icon: <FaShieldAlt /> },
  { title: "Transparent Transactions", icon: <FaHandshake /> },
  { title: "Turnkey Construction", icon: <FaHome /> },
  { title: "On-Time Delivery", icon: <FaClock /> },
  { title: "22+ Years Experience", icon: <FaAward /> },
  { title: "Design & Drawings", icon: <FaDraftingCompass /> },
  { title: "In-House Construction", icon: <FaCogs /> },
  { title: "Quality Construction", icon: <FaCheckCircle /> },
  { title: "End-to-End Ownership", icon: <FaProjectDiagram /> },
  { title: "10 Years Warranty", icon: <FaShieldAlt /> },
  { title: "Dedicated Resources", icon: <FaUsers /> },
];

const services = [
  {
    title: "Turnkey House Construction",
    desc: "End-to-end construction solutions from design to handover.",
    icon: <FaHome />,
  },
  {
    title: "Commercial Construction",
    desc: "Premium commercial buildings with modern infrastructure.",
    icon: <FaBuilding />,
  },
  {
    title: "Interior Design & Renovation",
    desc: "Luxury interiors tailored to your lifestyle.",
    icon: <FaPaintBrush />,
  },
  {
    title: "Residential Plots Development",
    desc: "High-growth investment plots in prime locations.",
    icon: <FaMapMarkedAlt />,
  },
  
];
const awards = [
  {
    title: "Best Emerging Builder",
    year: "2022",
    icon: <FaAward />,
  },
  {
    title: "Excellence in Construction",
    year: "2023",
    icon: <FaTrophy />,
  },
  {
    title: "Top Real Estate Developer",
    year: "2024",
    icon: <FaStar />,
  },
  {
    title: "Quality Construction Award",
    year: "2023",
    icon: <FaMedal />,
  },
];

const points = [
  "Transparent Pricing & No Hidden Charges",
  "High Quality Construction Standards",
  "On-Time Project Delivery",
  "Experienced Architects & Engineers",
  "Customer-Centric Approach",
  "End-to-End Project Management",
];

export default function AboutUs() {
  return (
    <section>
    <section className="py-24 px-6 md:px-20 bg-[#0A1F44] text-white relative overflow-hidden">

      {/* 🔶 BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#C9A646]/10 to-transparent"></div>

      {/* 🔶 TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center text-3xl md:text-5xl text-[#C9A646] mb-12"
      >
        About Our Company
      </motion.h2>

      {/* 🔶 INTRO */}
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto text-center text-gray-300 mb-16 leading-relaxed"
      >
        We are a premium construction and real estate development company
        specializing in residential plots, turnkey house construction, and
        interior design solutions. With a commitment to quality, transparency,
        and innovation, we deliver modern living spaces that combine aesthetics
        with functionality.
      </motion.p>

      {/* 🔶 STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-20">

        {[
          { number: "300+", label: "Homes Constructed" },
          { number: "75+", label: "Projects Completed" },
          { number: "300+", label: "Happy Clients" },
          { number: "8+", label: "Years Experience" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20"
          >
            <h3 className="text-3xl text-[#C9A646] font-bold">
              {item.number}
            </h3>
            <p className="text-gray-300 text-sm mt-2">
              {item.label}
            </p>
          </motion.div>
        ))}

      </div>

      {/* 🔶 MISSION & VISION */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* MISSION */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
        >
          <h3 className="text-xl text-[#C9A646] mb-4">
            Our Mission
          </h3>
          <p className="text-gray-300 leading-relaxed">
            To deliver high-quality construction and real estate solutions
            that exceed customer expectations through innovation,
            transparency, and excellence in execution.
          </p>
        </motion.div>

        {/* VISION */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
        >
          <h3 className="text-xl text-[#C9A646] mb-4">
            Our Vision
          </h3>
          <p className="text-gray-300 leading-relaxed">
            To become a trusted leader in the construction and real estate
            industry by creating sustainable, modern, and luxurious living
            environments.
          </p>
        </motion.div>

      </div>

    </section>
    <section className="py-24 px-6 md:px-20 bg-[#F8F5F0]">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* 🔶 IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl shadow-2xl">

            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
              alt="Founder of Construction Company"
              className="w-full h-[500px] object-cover"
            />

            {/* GOLD OVERLAY LIGHT */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

          </div>

          {/* GOLD BORDER ACCENT */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-[#C9A646] rounded-xl"></div>
        </motion.div>

        {/* 🔶 CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
        >

          <h2 className="text-3xl md:text-5xl text-[#0A1F44] mb-6">
            Founder’s Message
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Our vision has always been to redefine construction and real estate
            by delivering quality, trust, and modern living solutions. Every
            project we undertake reflects our commitment to excellence and our
            passion for building spaces that truly matter.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            We believe in transparency, innovation, and customer satisfaction.
            Our goal is not just to build structures, but to create long-lasting
            relationships with our clients.
          </p>

          {/* SIGNATURE STYLE */}
          <div className="mt-8">

            <p className="text-gray-500">Founder & Managing Director</p>
          </div>

        </motion.div>

      </div>
    </section>
       <section className="py-24 px-6 md:px-20 bg-[#0A1F44] text-white relative overflow-hidden">

      {/* 🔶 GOLD BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#C9A646]/10 to-transparent"></div>

      {/* 🔶 TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center text-3xl md:text-5xl text-[#C9A646] mb-16"
      >
        Awards & Achievements
      </motion.h2>

      {/* 🔶 GRID */}
      <div className="grid md:grid-cols-4 gap-8">

        {awards.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ duration: 0.5 }}
            className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center shadow-lg group"
          >

            {/* 🔶 ICON */}
            <div className="text-[#C9A646] text-3xl mb-4 group-hover:scale-110 transition">
              {item.icon}
            </div>

            {/* 🔶 TITLE */}
            <h3 className="text-lg font-semibold mb-2">
              {item.title}
            </h3>

            {/* 🔶 YEAR */}
            <p className="text-gray-300 text-sm">
              {item.year}
            </p>

            {/* 🔥 GOLD HOVER BORDER */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[#C9A646] transition"></div>

          </motion.div>
        ))}

      </div>
    </section>
     <section className="py-20 px-6 md:px-20 bg-[#F8F5F0]">

      <h2 className="text-center text-3xl md:text-5xl text-[#0A1F44] mb-16">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        {services.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="bg-white p-6 rounded-2xl shadow-lg text-center"
          >
            <div className="text-[#C9A646] text-3xl mb-4">
              {item.icon}
            </div>

            <h3 className="font-semibold mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600 text-sm">
              {item.desc}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
     <section className="py-20 px-6 md:px-20 bg-[#0A1F44] text-white">

      <h2 className="text-center text-3xl md:text-5xl text-[#C9A646] mb-16">
        Why Choose Us
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {points.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20"
          >
            ✔ {item}
          </motion.div>
        ))}

      </div>
    </section>
     <section className="py-20 px-6 md:px-20 bg-white text-center">

      <h2 className="text-3xl md:text-5xl text-[#0A1F44] mb-10">
        Our Strength
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 mb-12">
        With years of experience in construction and real estate, we have
        successfully delivered projects that reflect quality, trust, and
        innovation. Our team ensures every project meets the highest standards.
      </p>

      <div className="grid md:grid-cols-4 gap-6">

        {[
          "100+ Turnkey Homes Delivered",
          "50+ Commercial Projects",
          "25+ Interior Designs",
          "8+ Years Industry Experience",
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            className="bg-[#F8F5F0] p-6 rounded-xl shadow"
          >
            {item}
          </motion.div>
        ))}

      </div>
    </section>
    <section className="py-24 px-6 md:px-20 bg-[#0A1F44] text-white relative overflow-hidden">

      {/* 🔶 BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#C9A646]/10 to-transparent"></div>

      {/* 🔶 TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center text-3xl md:text-5xl text-[#C9A646] mb-16"
      >
        Why Choose Us
      </motion.h2>

      {/* 🔶 GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

        {features.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center group shadow-lg"
          >

            {/* 🔶 ICON */}
            <div className="text-[#C9A646] text-3xl mb-4 group-hover:scale-110 transition">
              {item.icon}
            </div>

            {/* 🔶 TEXT */}
            <p className="text-sm md:text-base font-medium">
              {item.title}
            </p>

            {/* 🔥 GOLD BORDER HOVER */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[#C9A646] transition"></div>

          </motion.div>
        ))}

      </div>

    </section>
    </section>
    
  );
}