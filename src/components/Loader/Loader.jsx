// src/components/shared/Loader.jsx
import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center max-w-[1480px] mx-auto  justify-center min-h-screen bg-white">
      <span className="loading loading-spinner loading-xl text-[#077F46]"></span>
    </div>
  );
};

export default Loader;
