"use client";
import React from 'react';


const Cnavbar = ({ image, name }) => {
  return (
    <div className="bg-gray-800 py-4 bg-opacity-80 backdrop-blur-lg fixed top-0 w-full z-10 shadow-lg">
      <nav className="container mx-auto flex justify-between items-center p-4">
        <div className="flex items-center space-x-2">



const Cnavbar = ({ image, name }) => {
  return (
    <div className="bg-gray-800 py-8 bg-opacity-80 backdrop-blur-lg fixed top-0 w-full z-10 shadow-lg">
      <nav className="container mx-auto flex justify-between items-center p-4">
        <div className="flex items-center space-x-2 py-2">

          <img src={image} alt={`${name}`} className="h-10 w-10" />
          <span className="text-white font-bold text-lg">{name}</span>
        </div>
        <ul className="flex space-x-6">
          <li>
            <a href="/" className="text-white hover:text-blue-300 transition duration-300 text-lg">Home</a>
          </li>
          <li>
            <a href="/events" className="text-white hover:text-blue-300 transition duration-300 text-lg">Events</a>
          </li>
        </ul>
      </nav>
    </div>
  );
};


export default Cnavbar;
