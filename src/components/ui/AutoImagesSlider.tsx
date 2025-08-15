"use client";
import React, { useEffect, useState } from "react";

const AutoImageSlider = ({
  images,
  interval = 3000,
}: {
  images: string[];
  interval?: number;
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <img
      src={images[index]}
      alt={`slide-${index}`}
      className="w-full h-full object-cover transition-opacity duration-500 rounded-lg"
    />
  );
};

export default AutoImageSlider;
