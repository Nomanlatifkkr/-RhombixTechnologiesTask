import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import NavItems from "./NavItems";
import CTAButton from "./CTAButton";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-dark/95 backdrop-blur-md sticky top-0 z-50 shadow-[0_0_20px_rgba(0,255,153,0.2)]">
      <div className="container mx-auto flex items-center justify-between py-4 px-6 md:px-10">
        {/* Logo */}
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-10">
          <NavItems />
        </nav>

        {/* CTA Button (Desktop) */}
        <div className="hidden lg:block">
          <CTAButton />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden flex flex-col justify-center items-center space-y-1 w-10 h-10 bg-black/70 rounded-md"
        >
          <span
            className={`w-6 h-0.5 bg-white transition-transform duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${
              isMenuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-transform duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div className="bg-black/30">
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
              className="fixed mt-50 inset-0 bg-black backdrop-blur-md flex flex-col justify-center items-center space-y-8 z-40"
            >
              <div className="w-full bg-black/60 flex flex-col items-center justify-center text-center py-4 gap-2 ">
                <NavItems mobile onItemClick={() => setIsMenuOpen(false)} />
                <CTAButton onClick={() => setIsMenuOpen(false)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
