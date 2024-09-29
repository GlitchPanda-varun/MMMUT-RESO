"use client";
import React, { useEffect, useState } from 'react';
import leadsData from '../../data/leads.json'; 

const MeetOurLeads = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    console.log("Leads Data:", leadsData);
    if (Array.isArray(leadsData)) {
      setLeads(leadsData); 
    } else {
      console.error("Invalid leadsData format:", leadsData);
    }
  }, []);

  if (!Array.isArray(leads)) {
    return <div>Error: Leads data is not an array.</div>;
  }

  return (
    <div className="bg-gray flex items-center justify-center min-h-screen p-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Meet Our Leads</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {leads.map((lead, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">{lead.name}</h3>
                  <p className="text-sm text-gray-700 font-semibold">{lead.position}</p>
                </div>
                <div>
                  <img src={lead.image} alt={lead.name} className="w-16 h-16 rounded-full" />
                </div>
              </div>
              <p className="text-sm text-gray-700 mt-2">{lead.description}</p>
              <p className="text-xs text-green-600 font-bold mt-2">Lead Position</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MeetOurLeads;
