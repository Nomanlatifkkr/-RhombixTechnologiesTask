import React from "react";
import { Cv } from "../../assets";

const CTAButton = ({ onClick }) => {
  return (
    <a
      href={Cv}
      download
      onClick={onClick}
      className="bg-gradient-to-r from-mint-500 to-green-500 px-5 py-2 rounded-full font-semibold shadow-[0_0_15px_#00ff99] hover:shadow-[0_0_25px_#00ff99] transition-all duration-300 text-white"
    >
      Download Resume
    </a>
  );
};

export default CTAButton;
