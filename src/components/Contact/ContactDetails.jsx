import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const ContactDetails = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full md:w-1/2 space-y-6 text-gray-300"
    >
      <h3 className="text-2xl font-semibold text-mint-400 mb-4">Get In Touch 📞</h3>

      <p className="text-gray-400">
        I’m always open to discussing new projects, creative ideas, or
        opportunities to collaborate. Let’s make something amazing together!
      </p>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <FaEnvelope className="text-mint-400 text-xl" />
          <span>nomanlatif@example.com</span>
        </div>
        <div className="flex items-center gap-3">
          <FaPhone className="text-mint-400 text-xl" />
          <span>+92 305 9824400</span>
        </div>
        <div className="flex items-center gap-3">
          <FaMapMarkerAlt className="text-mint-400 text-xl" />
          <span>Bahawalnagar, Punjab, Pakistan</span>
        </div>
      </div>

      <div className="flex gap-5 mt-6">
        <a href="https://github.com/Nomanlatifkkr" target="_blank" rel="noreferrer">
          <FaGithub className="text-2xl hover:text-mint-400 transition" />
        </a>
        <a href="https://www.linkedin.com/in/noman-latif-a776b0294/" target="_blank" rel="noreferrer">
          <FaLinkedin className="text-2xl hover:text-mint-400 transition" />
        </a>
      </div>
    </motion.div>
  );
};

export default ContactDetails;
