import React from "react";
import { motion } from "framer-motion";

const ProjectPopup = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="bg-gray-900 rounded-2xl p-6 max-w-lg w-full text-center shadow-2xl"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="rounded-lg w-full h-56 object-cover mb-4"
        />
        <h2 className="text-2xl font-bold text-mint-400 mb-2">
          {project.title}
        </h2>
        <p className="text-gray-300 mb-4">{project.description}</p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-mint-400 underline hover:text-mint-300"
        >
          View Project ↗
        </a>
        <button
          onClick={onClose}
          className="mt-6 bg-mint-500 hover:bg-mint-600 text-gray-900 px-5 py-2 rounded-full font-semibold"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  );
};

export default ProjectPopup;
