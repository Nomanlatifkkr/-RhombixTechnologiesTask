import React, { useState } from "react";
import ProjectHeading from "./ProjectHeading";
import ProjectCard from "./ProjectCard";
import ProjectPopup from "./ProjectPopup";
import { Portfolio, Portfolio2, Project } from "../../assets";
const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Medicine CRM System",
      shortDesc: "A professional medicine sales & stock CRM with reports.",
      description:
        "Built using PHP, MySQL, and Chart.js for sales tracking and alert management.",
      image: Project,
      link: "https://yourprojectlink.com",
    },
    {
      id: 2,
      title: "Social Media Website",
      shortDesc: "This is My social Media Website that build use MERN stack",
      description:
        "A real time real respsoive And interactive Website Build using the MERN",
      image: Portfolio2,
      link: "https://github.com/Nomanlatifkkr/Travel-Story-",
    },
    {
      id: 3,
      title: "React Portfolio",
      shortDesc: "Animated personal portfolio with Framer Motion.",
      description:
        "A sleek React portfolio showcasing projects, skills, and education.",
      image: Portfolio,
      link: "https://nomankkr.netlify.app/",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 px-6 md:px-16 bg-dark text-gray-300">
      <ProjectHeading />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
        ))}
      </div>
      <ProjectPopup project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default ProjectsSection;
