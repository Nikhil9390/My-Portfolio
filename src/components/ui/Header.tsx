// src/components/Header.tsx
import React from "react";

export function Header() {
  return (
    <header className="w-full px-6 py-4 flex items-center justify-between bg-black/90 backdrop-blur-md shadow-md fixed top-0 left-0 z-50">
      <div className="flex items-center">
        <img
          src="profile1.jpeg"
          alt="Logo"
          className="h-10 w-10 rounded-full  transition-transform duration-300 hover:scale-150"
        />
        <span className="text-neutral-300 font-semibold text-lg hidden sm:inline">
          Sai Nikhil Tatavarthy
        </span>
      </div>

      {/* Optional Right Side Items (like nav or dock) */}
      {/* <nav className="text-white">...</nav> */}
    </header>
  );
}
