import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark border-t border-gray-800 py-10 text-gray-400">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-8"
      >
        {/* 🔹 Left Section — Brand Info */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-2xl font-bold text-mint-400">Noman Latif</h2>
          <p className="text-gray-500 text-sm">
            Web Developer • MERN Stack Engineer • UI/UX Designer
          </p>
          <p className="text-gray-500 text-xs">© {new Date().getFullYear()} All Rights Reserved.</p>
        </div>

        {/* 🔹 Middle Section — Quick Links */}
        <div className="flex gap-6 text-sm">
          <a
            href="#about"
            className="hover:text-mint-400 transition duration-300"
          >
            About
          </a>
          <a
            href="#projects"
            className="hover:text-mint-400 transition duration-300"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-mint-400 transition duration-300"
          >
            Contact
          </a>
        </div>

        {/* 🔹 Right Section — Social Icons */}
        <div className="flex gap-5 text-xl">
          <a
            href="https://github.com/Nomanlatifkkr"
            target="_blank"
            rel="noreferrer"
            className="hover:text-mint-400 transition duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/noman-latif-a776b0294/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-mint-400 transition duration-300"
          >
            <FaLinkedin />
          </a>
         
         
            
        </div>
      </motion.div>

      {/* Subtle bottom animation bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1 }}
        className="mt-8 h-[2px] bg-gradient-to-r from-mint-400 to-green-500 origin-left"
      />
    </footer>
  );
};

export default Footer;
