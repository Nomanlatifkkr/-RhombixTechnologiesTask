import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const ProjectHeading = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-12"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-mint-400">
        <Typewriter
          words={["My Projects 💻", "Recent Works 🚀"]}
          loop={true}
          cursor
          cursorStyle="_"
          typeSpeed={80}
          deleteSpeed={50}
          delaySpeed={1500}
        />
      </h2>

      <p className="text-gray-400 mt-3 text-lg">
        A showcase of my latest creative and development projects.
      </p>
    </motion.div>
  );
};

export default ProjectHeading;
