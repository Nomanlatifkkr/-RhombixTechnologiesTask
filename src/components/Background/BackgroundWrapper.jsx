import React from "react";

const BackgroundWrapper = ({ children }) => {
  return (
    <div id="Home" className="relative min-h-screen overflow-hidden bg-gradient-to-b from-dark via-[#001a13] to-dark">
      {/* 🌌 Animated particles */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-mint-500 rounded-full opacity-60 animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
            }}
          ></div>
        ))}
      </div>

      {/* ✨ Shimmer overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,255,128,0.08),_transparent_70%)] animate-pulse"></div>

      {/* 📦 Content area */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        {children}
      </div>
    </div>
  );
};

export default BackgroundWrapper;
