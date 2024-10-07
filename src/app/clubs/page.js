"use client";
import React, { useEffect, useState } from "react";
import clubsData from "../../data/clubs.json";
import { useRouter } from "next/navigation";
import Cnavbar from "@/components/web/clubscomponents/Cnavbar";
import Footer from "@/components/web/Footer";

const MeetOurClubs = () => {
  const router = useRouter();
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    setClubs(clubsData["Clubs & Societies"]);
  }, []);

  if (!Array.isArray(clubs)) {
    return <div>Error: Clubs data is not an array.</div>;
  }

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
    <>
      <header className="text-gray-400 body-font mt-12">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
            <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
              Meet Our{" "}
              <span className="underline underline-offset-3 decoration-8 decoration-blue-400 dark:decoration-blue-600">
                Clubs
              </span>
            </h1>
          </nav>
        </div>
      </header>
      <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {clubs.map((club) => (
              <div
                key={club.id}
                className="flex flex-col items-center cursor-pointer mb-4 bg-gray-800 p-6 rounded-lg shadow-lg hover:bg-gray-700 transition-transform transform hover:scale-105"
                onClick={() => handleCardClick(club)}
              >
                <div className="relative w-64 h-64 rounded-full bg-gradient-to-r from-white-400 to-white-500 flex items-center justify-center overflow-hidden shadow-lg scaling">
                  <img
                    src={club.image}
                    alt={`${club.name} logo`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-center text-white">
                  {club.name}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
};

export default MeetOurClubs;
