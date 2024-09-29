"use client";
import React, { useEffect, useState } from 'react';

import data from '../../data/leads.json';
import clubs from '../../components/web/clubs/Clubs';

const Clubs = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    setEvents(data);
  }, []);

  return (
    <div className="bg-white p-8">
      <div className="container mx-auto text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Explore Our Events</h1>
        <h2 className="text-xl font-semibold">2024</h2>
      </div>

    
      <div className="flex justify-center space-x-4">
        {events.map((event, index) => (
          <div key={index} className="bg-gradient-to-b from-blue-400 to-green-400 rounded-lg shadow-lg p-4 w-1/4 relative">
            <div className="absolute top-2 left-2 bg-gray-800 text-white px-2 py-1 rounded-full text-xs">{event.name}</div>
            <div className="mt-12 text-center">
              <h3 className="text-lg font-bold">{event.name}</h3>
              <p className="text-sm text-gray-700 mt-2">{event.description}</p>
            </div>
            <button className="bg-green-600 text-white rounded-full py-2 px-4 mt-4 absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
              <span>→</span>
            </button>
          </div>
        ))}
      </div>

      {/* Additional Navigation Section */}
      <div className="flex justify-center mt-8 space-x-4">
        <button className="bg-gray-200 py-2 px-4 rounded-full">Events</button>
        <button className="bg-gray-200 py-2 px-4 rounded-full">Events</button>
      </div>
    </div>
  );
};

export default Clubs;
