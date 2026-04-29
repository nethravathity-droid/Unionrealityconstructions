import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">

        {/* LOGO LEFT (BIGGER + PREMIUM) */}
        <Link to="/" className="flex items-center gap-3">

          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-120 md:w-16 object-contain 
            drop-shadow-[0_6px_15px_rgba(201,166,70,0.5)]"
          />

          <span
            className={`text-lg md:text-xl font-semibold tracking-wide ${
              scrolled ? "text-[#0A1F44]" : "text-white"
            }`}
          >
            <span className="text-[#C9A646]">Union  Reality</span> and Constructions
          </span>

        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">

          {[
            { name: "Home", path: "/" },
            { name: "Projects", path: "/ProjectDetails" },
            { name: "Constructions", path: "/Constructions" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
          ].map((item, i) => (
            <Link
              key={i}
              to={item.path}
              className={`relative font-medium transition ${
                scrolled ? "text-[#0A1F44]" : "text-white"
              } hover:text-[#C9A646]`}
            >
              {item.name}

              {/* gold underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#C9A646] transition-all duration-300 hover:w-full"></span>
            </Link>
          ))}

          {/* CTA BUTTON */}
          <button
            onClick={() => (window.location.href = "tel:+919901079241")}
            className="relative px-6 py-2 rounded-full font-semibold 
            bg-gradient-to-r from-[#C9A646] to-[#E5C76B] text-black
            shadow-[0_0_10px_rgba(201,166,70,0.6)]
            hover:shadow-[0_0_20px_rgba(201,166,70,1)]
            transition"
          >
            Enquire Now
          </button>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={scrolled ? "text-[#0A1F44]" : "text-white"}>
            ☰
          </span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-[500px] py-6" : "max-h-0"
        } bg-[#0A1F44] text-white`}
      >
        <div className="flex flex-col items-center gap-5">

          {["Home", "Projects", "Constructions", "About", "Contact"].map(
            (item, i) => (
              <Link
                key={i}
                to={`/${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#C9A646] transition"
              >
                {item}
              </Link>
            )
          )}

          <button
            onClick={() => (window.location.href = "tel:+919901079241")}
            className="mt-3 px-6 py-2 rounded-full 
            bg-gradient-to-r from-[#C9A646] to-[#E5C76B] text-black"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </nav>
  );
}