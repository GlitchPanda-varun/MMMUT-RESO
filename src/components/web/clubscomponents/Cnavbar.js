// Cnavbar.js
"use client";
import Link from "next/link";
import React from "react";

const Cnavbar = ({ image, name }) => {
  return (
    <header className="text-gray-900 bg-green-900 body-font mt-12 rounded-md">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        {/* Club Logo */}
        {image && (
          <div className="mr-5 flex-shrink-0">
            <img
              src={image}
              alt={`${name} logo`}
              className="h-12 w-12 object-cover rounded-full"
            />
          </div>
        )}

        {/* Navbar Links */}
        <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
          <Link href="/" className="mr-5 hover:text-white">
            Home
          </Link>
          <Link href="/" className="mr-5 hover:text-white">
            Events
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Cnavbar;
