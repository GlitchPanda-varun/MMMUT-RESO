'use client'
import React, { useState } from 'react';

export default function SyllabusSection() {
  const syllabusData = [
    {
      branch: 'CSE',
      syllabus: 'Syllabus for Computer Science Engineering',
      pdfLink: 'https://drive.google.com/file/d/13NaQ9lEnQbBj5-sWWbnPJ0peBBQY2k5x/view',
      sessions: ['2022-2026', '2023-2027'],
    },
    {
      branch: 'IT',
      syllabus: 'Syllabus for Information Technology',
      pdfLink: 'https://example.com/it-syllabus.pdf',
      sessions: ['2022-2026'],
    },
    {
      branch: 'ECE',
      syllabus: 'Syllabus for Electronics and Communication Engineering',
      pdfLink: 'https://example.com/ece-syllabus.pdf',
      sessions: ['2023-2027'],
    },
    {
      branch: 'ME',
      syllabus: 'Syllabus for Mechanical Engineering',
      pdfLink: 'https://example.com/me-syllabus.pdf',
      sessions: ['2022-2026'],
    },
    {
      branch: 'CE',
      syllabus: 'Syllabus for Civil Engineering',
      pdfLink: 'https://example.com/ce-syllabus.pdf',
      sessions: ['2023-2027'],
    },
    {
      branch: 'BBA',
      syllabus: 'Syllabus for Bachelor of Business Administration',
      pdfLink: 'https://example.com/bba-syllabus.pdf',
      sessions: ['2022-2026', '2023-2027'],
    },
    {
      branch: 'MCA',
      syllabus: 'Syllabus for Master of Computer Applications',
      pdfLink: 'https://example.com/mca-syllabus.pdf',
      sessions: ['2022-2026'],
    },
    {
      branch: 'ECE-IoT',
      syllabus: 'Syllabus for Electronics and Communication Engineering - Internet of Things',
      pdfLink: 'https://example.com/ece-iot-syllabus.pdf',
      sessions: ['2023-2027'],
    },
    {
      branch: 'CHE',
      syllabus: 'Syllabus for Chemical Engineering',
      pdfLink: 'https://example.com/che-syllabus.pdf',
      sessions: ['2022-2026'],
    },
    {
      branch: 'EE',
      syllabus: 'Syllabus for Electrical Engineering',
      pdfLink: 'https://example.com/ee-syllabus.pdf',
      sessions: ['2023-2027'],
    },
    // Add more branches if needed
  ];

  const [selectedSession, setSelectedSession] = useState('');
  const [selectedSyllabus, setSelectedSyllabus] = useState(null);

  const handleSessionChange = (e) => {
    setSelectedSession(e.target.value);
  };

  const filteredSyllabus = syllabusData.filter((syllabus) =>
    syllabus.sessions.includes(selectedSession)
  );

  const handleViewSyllabus = (syllabus) => {
    setSelectedSyllabus(syllabus);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#240046] to-[#10002B] text-white p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Syllabus</h1>
      
      <div className="flex flex-col lg:flex-row flex-1 gap-4">
        {/* Syllabus Container */}
        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col max-h-[88vh] overflow-hidden">
          <div className="p-4 flex-1 overflow-auto">
            {/* Session Filter */}
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-bold">All Syllabus</h2>
              <select
                value={selectedSession}
                onChange={handleSessionChange}
                className="p-2 border border-gray-700 bg-[#10002B] text-white rounded-md"
              >
                <option value="">Select Session</option>
                <option value="2022-2026">2022-2026</option>
                <option value="2023-2027">2023-2027</option>
                {/* Add more sessions if needed */}
              </select>
            </div>

            {/* Syllabus Cards */}
            <div className="flex flex-col gap-4">
              {filteredSyllabus.length > 0 ? (
                filteredSyllabus.map((syllabus, index) => (
                  <div
                    key={index}
                    className="bg-[#240046] border border-[#4B0082] shadow-lg rounded-lg p-4 cursor-pointer hover:bg-[#4B0082]"
                    onClick={() => handleViewSyllabus(syllabus)}
                  >
                    <h2 className="text-lg font-bold mb-2 text-white">
                      {syllabus.branch}
                    </h2>
                    <p className="text-sm mb-1 text-white">{syllabus.syllabus}</p>
                    <button className="mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-400">
                      View Syllabus
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400">
                  No syllabi found for the selected session.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Syllabus Details */}
        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col">
          <div className="flex-1 p-4 lg:p-6 relative">
            {selectedSyllabus ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">
                    {selectedSyllabus.branch} - Syllabus
                  </h2>
                </div>
                <div className="relative w-full h-[70vh]">
                  <iframe
                    src={selectedSyllabus.pdfLink}
                    className="absolute inset-0 w-full h-full border-0"
                    title={`${selectedSyllabus.branch} Syllabus`}
                    allow="fullscreen"
                  ></iframe>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-400">
                Select a syllabus to view details.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
