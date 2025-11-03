import React from "react";
import { motion } from "framer-motion";

const ProjectCard = ({ project, onOpen }) => {
return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="relative bg-gray-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
      onClick={() => onOpen(project)}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-64 object-cover group-hover:opacity-40 transition"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition">
        <h3 className="text-2xl font-semibold text-mint-400">
          {project.title}
        </h3>
        <p className="text-gray-300 mt-2 px-4">{project.shortDesc}</p>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
