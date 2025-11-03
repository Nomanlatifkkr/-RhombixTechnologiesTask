// src/components/About/EducationSection.jsx
import React from "react";
import { motion } from "framer-motion";

const EducationSection = () => {
  const education = [
    {
      degree: "BS Computer Science",
      institute: "University of KFUEIT",
      year: "2021 - 2025",
      desc: "Focused on software engineering, web development, and database systems.",
    },
    {
      degree: "Intermediate (Pre-Engineering)",
      institute: "govt post Graduate collage BahawalNagar",
      year: "2019 - 2021",
      desc: "Studied mathematics, physics, and computer fundamentals.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-10 text-center md:text-left"
    >
      <h3 className="text-3xl font-bold text-mint-400">Education</h3>

      <div className="space-y-6">
        {education.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-gray-800/40 rounded-xl hover:bg-gray-700/40 transition duration-300"
          >
            <h4 className="text-xl font-semibold text-white">{item.degree}</h4>
            <p className="text-mint-400 font-medium">{item.institute}</p>
            <p className="text-gray-400 text-sm">{item.year}</p>
            <p className="text-gray-400 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default EducationSection;
