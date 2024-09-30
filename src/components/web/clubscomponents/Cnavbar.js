import React from 'react';

const Cnavbar = () => {
  return (
    <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg fixed top-0 w-full z-10 shadow-lg">
      <nav className="container mx-auto flex justify-between items-center p-4">
        {/* Logo Section */}
        <div className="flex items-center space-x-2">
          <img src="/path/to/logo.png" alt="Club Logo" className="h-10 w-10" /> {/* Replace with your logo path */}
          <span className="text-white font-bold text-lg">Coders & Developers Club</span>
        </div>

        {/* Navigation Links */}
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
}

export default Cnavbar;
