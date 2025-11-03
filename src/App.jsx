import React from "react";
import Header from "./components/Header/Header";
import BackgroundWrapper from "./components/Background/BackgroundWrapper";
import HeroSection from "./components/HeroSession/HeroSection";
import AboutSection from "./components/Aboutus/AboutSection";
import ProjectsSection from "./components/Projects/ProjectsSection";
import ContactSection from "./components/Contact/ContactSection";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="min-h-screen bg-dark text-white scroll-smooth">
      <Header />

      {/* 🏠 Home Section */}
      <section id="home">
        <BackgroundWrapper>
          <HeroSection />
        </BackgroundWrapper>
      </section>

      {/* 👤 About Section */}
      <section id="about">
        <AboutSection />
      </section>

      {/* 💼 Projects Section */}
      <section id="projects">
        <ProjectsSection />
      </section>

      {/* ✉️ Contact Section */}
      <section id="contact">
        <ContactSection />
      </section>

      {/* ⚡ Footer */}
      <Footer />
    </div>
  );
}

export default App;
