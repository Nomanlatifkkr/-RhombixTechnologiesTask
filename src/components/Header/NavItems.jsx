import React from "react";

const NavItems = ({ mobile = false, onItemClick }) => {
  const items = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
   
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  if (mobile) {
    return (
      <nav className="flex flex-col items-center space-y-6 text-xl ">
        {items.map((item, index) => (
          <a
            key={index}
            href={item.href}
            onClick={onItemClick}
            className="text-white hover:text-mint-400 transition-all duration-300 hover:scale-105"
          >
            {item.label}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <nav className="flex items-center space-x-8">
      {items.map((item, index) => (
        <a
          key={index}
          href={item.href}
          className="text-gray-300 hover:text-mint-400 relative group"
        >
          {item.label}
          <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-mint-400 transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </nav>
  );
};

export default NavItems;
