import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { image } from "../../assets";
const HeroSection = () => {
  return (
    <section id="Home" className="flex flex-col md:flex-row items-center justify-between gap-12 py-20 md:py-28">
      {/* Left Side */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          Hi, I’m{" "}
          <span className="bg-gradient-to-r from-mint-500 to-green-400 text-transparent bg-clip-text">
            Noman Latif
          </span>
        </h2>

        <h3 className="text-2xl md:text-3xl text-gray-300 font-semibold">
          <Typewriter
            words={[
              "Web Developer 🌐",
              "MERN Stack Engineer ⚡",
              "Next.js Developer 🚀",
              "UI/UX Designer 🎨",
              "Photoshop Expert 🖌️",
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </h3>

        <p className="text-gray-400 max-w-md mx-auto md:mx-0">
          I create modern, responsive, and high-performance web experiences that
          combine creativity with technology. Let’s build something amazing!
        </p>

        <div className="flex justify-center md:justify-start gap-4 mt-6">
          <a
            href="#projects"
            className="bg-gradient-to-r from-mint-500 to-green-500 px-6 py-3 rounded-full font-semibold shadow-glow hover:shadow-[0_0_20px_#00ff99] transition duration-300"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="border border-mint-500 px-6 py-3 rounded-full font-semibold text-mint-500 hover:bg-mint-500 hover:text-dark transition duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex justify-center md:justify-end relative">
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-transparent bg-gradient-to-r from-mint-500 to-green-500 p-1">
          <img
            src={image}
            alt="Noman Latif"
            className="rounded-full w-full h-full object-cover shadow-[0_0_30px_#00ff99]"
          />
          <div className="absolute inset-0 rounded-full border-4 border-transparent animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0%,#00ff99_100%)] opacity-20"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
