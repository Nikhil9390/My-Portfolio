// components/ui/HamsterLoader.tsx
"use client";

import React from "react";
import "./loader.css"; // we'll add this file next

export const Loader = () => {
  return (
    <div className="flex items-center justify-center h-screen w-screen bg-black">
    <div className="loader">
    <div className="circle"></div>
    <div className="circle"></div>
    <div className="circle"></div>
    <div className="circle"></div>
</div>
</div>

  );
};
