// src/components/About/AboutSection.jsx
import React from "react";
import AboutIntro from "./AboutIntro";
import SkillsSection from "./SkillsSection";
import EducationSection from "./EducationSection";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-28 px-6 md:px-16 bg-dark text-gray-300 space-y-24"
    >
      <AboutIntro />
      <SkillsSection />
      <EducationSection />
    </section>
  );
};

export default AboutSection;
