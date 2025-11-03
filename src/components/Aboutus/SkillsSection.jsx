// src/components/About/SkillsSection.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaFigma,
 
} from "react-icons/fa";
import { SiAdobe } from "react-icons/si";

const skills = [
  { icon: <FaHtml5 className="text-orange-500" />, name: "HTML5" },
  { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS3" },
  { icon: <FaJs className="text-yellow-400" />, name: "JavaScript" },
  { icon: <FaReact className="text-cyan-400" />, name: "React / Next.js" },
  { icon: <FaNodeJs className="text-green-500" />, name: "Node.js / Express" },
  { icon: <FaDatabase className="text-amber-400" />, name: "MongoDB / SQL" },
  { icon: <FaFigma className="text-pink-400" />, name: "Figma" },
  { icon: <SiAdobe className="text-red-500" />, name: "Photoshop" },
];

const SkillsSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-10 text-center md:text-left"
    >
      <h3 className="text-3xl font-bold text-mint-400">My Skills</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 ">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center p-6 rounded-xl bg-gray-800/40 hover:bg-gray-700/40 transition duration-300  hover:shadow-lg shadow-[0_0_10px_#00ff99]"
          >
            <div className="text-4xl mb-2">{skill.icon}</div>
            <p className="text-gray-300 font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillsSection;
