"use client";

import React, { useEffect, useState } from 'react';
import leadsData from './data/leads.json'; 

const MeetOurLeads = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    setLeads(leadsData);
  }, []);

  return (
    <div className="bg-white flex items-center justify-center min-h-screen p-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-start mb-8">
          <button className="flex items-center bg-gray-100 rounded-full py-2 px-4 hover:bg-gray-200">
            <span className="mr-2">→</span> Go to next
          </button>
        </div>

        <h1 className="text-4xl font-bold mb-6">Meet Our Leads</h1>

        {/* Cards Container */}
        <div className="flex space-x-4 overflow-hidden">
          {leads.map((lead, index) => (
            <div
              key={index}
              className="w-1/4 h-72 rounded-xl bg-gradient-to-r from-blue-400 to-blue-500 flex items-center justify-center"
            >
              <button className="bg-white rounded-full p-4 shadow-md">
                <span>→</span>
              </button>
            </div>
          ))}
        </div>

        {/* Text Section */}
        <div className="mt-8">
          <p className="text-sm text-gray-700">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.
          </p>
          <a href="#details" className="mt-4 text-black font-semibold inline-flex items-center hover:underline">
            Explore in Details <span className="ml-2">→</span>
          </a>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8">
          <button className="bg-gray-100 p-2 rounded-full hover:bg-gray-200">←</button>
          <div className="h-1 w-24 bg-black"></div>
          <button className="bg-gray-100 p-2 rounded-full hover:bg-gray-200">→</button>
        </div>
      </div>
    </div>
  );
};

export default MeetOurLeads;
