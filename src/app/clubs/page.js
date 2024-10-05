"use client";
import React, { useEffect, useState } from 'react';
import clubsData from '../../data/clubs.json'; 
import { useRouter } from 'next/navigation'; 

import Cnavbar from '@/components/web/clubscomponents/Cnavbar';


const MeetOurClubs = () => {
  const router = useRouter(); 
  const [clubs, setClubs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [clubsPerPage] = useState(4);

  useEffect(() => {
    setClubs(clubsData["Clubs & Societies"]);
  }, []);

  if (!Array.isArray(clubs)) {
    return <div>Error: Clubs data is not an array.</div>;
  }

  const totalPages = Math.ceil(clubs.length / clubsPerPage);

  const indexOfLastClub = currentPage * clubsPerPage;
  const indexOfFirstClub = indexOfLastClub - clubsPerPage;
  const currentClubs = clubs.slice(indexOfFirstClub, indexOfLastClub);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleCardClick = (club) => {
    // Map the club names to their routes
    const clubRoutes = {
      "Coders & Developers Club": "/clubs/cdc",
      "Computer Engineering Society": "/clubs/ces", 
      "Training & Placement Cell": "/clubs/t&p",
      "Cultural Synod Club": "/clubs/cultural",
      "Day-Scholars Club": "/clubs/day-scholars",
      "Google Developers Group": "/clubs/gdg",
      "Drone & IoT Club": "/clubs/drone-iot",
      "The Editorial Board": "/clubs/editorial",
      "Robotics Club": "/clubs/robotics",
      "University & Innovation Cell": "/clubs/uic",
      "IEEE-SB": "/clubs/ieee",
      "National Service Scheme": "/clubs/nss",
      "National Cadet Corps": "/clubs/ncc",
      "Social Engineer’s Board": "/clubs/social-engineers",
      "SAE Collegiate Club": "/clubs/sae",
      "E-Cell Club": "/clubs/e-cell",
      
      
      
    };

    const route = clubRoutes[club.name] || `/clubs/${club.id}`;
    router.push(route); 
  };

  return (
    <div className="bg-gray flex items-center justify-center min-h-screen p-8 relative">

      <Cnavbar image="club.image" name="club.name" />

      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-6 text-center">Meet Our Clubs</h1>
        <div className="flex flex-wrap justify-center space-x-4 space-y-4">
          {currentClubs.map((club) => (
            <div key={club.id} className="flex flex-col items-center cursor-pointer mb-4" onClick={() => handleCardClick(club)}>
              <div className="relative w-64 h-64 rounded-full bg-gradient-to-r from-white-400 to-white-500 flex items-center justify-center overflow-hidden shadow-lg scaling">
                <img 
                  src={club.image} 
                  alt={`${club.name} logo`} 

                  className="absolute inset-0 w-full h-full object-cover brightness-350 contrast-350 saturate-350" 

                  className="absolute inset-0 w-full h-full object-cover opacity-30" 

                />
              </div>
              <h2 className="mt-2 text-lg font-semibold text-center">{club.name}</h2>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center mt-8">
          <button 
            onClick={() => paginate(currentPage - 1)} 
            className="bg-gray-600 p-2 rounded-full hover:bg-gray-100"
            disabled={currentPage === 1}
          >
            ←
          </button>
          <div className="h-1 w-24 bg-white"></div>
          <button 
            onClick={() => paginate(currentPage + 1)} 
            className="bg-gray-600 p-2 rounded-full hover:bg-gray-100"
            disabled={currentPage === totalPages} 
          >
            →
          </button>
        </div>

        <div className="flex justify-center mt-4">
          {Array.from({ length: totalPages }, (_, index) => (
            <button 
              key={index + 1} 
              onClick={() => paginate(index + 1)} 
              className={`mx-1 p-2 rounded-full ${currentPage === index + 1 ? 'bg-gray-600 text-white' : 'bg-gray-300'}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MeetOurClubs;
