// src/components/About/AboutIntro.jsx
import React from "react";
import { motion } from "framer-motion";

const AboutIntro = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center md:text-left space-y-6 max-w-4xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-mint-400">About Me</h2>
      <p className="text-gray-400 leading-relaxed">
        I’m <span className="text-mint-400 font-semibold">Noman Latif</span>, a
        passionate <span className="text-mint-400">MERN Stack Developer</span>{" "}
        and <span className="text-mint-400">UI/UX Designer</span> from Pakistan
        🇵🇰. I specialize in building fast, responsive, and visually appealing
        web applications that combine creativity and technology. My mission is
        to create digital experiences that are modern, engaging, and easy to
        use.
      </p>
    </motion.div>
  );
};

export default AboutIntro;
