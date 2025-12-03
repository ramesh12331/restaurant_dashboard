

import React, { useState, useEffect } from "react";

const Welcome = () => {
  const [firmName, setFirmName] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("firmName");
    setFirmName(name || "");
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div>
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
  font-semibold text-cyan-900 text-center pt-4">Welcome to OUR RESTAURANT : <span className="text-4xl text-amber-900">{firmName}</span></h1>
      <img
          src="restaurant_img.png"
          alt="Restaurant"
          className="
            w-full 
            max-w-[500px] 
            md:max-w-[700px] 
            lg:max-w-[700px]
            object-contain
            drop-shadow-xl
          "
        />
      </div>
    </div>
  );
};

export default Welcome;
