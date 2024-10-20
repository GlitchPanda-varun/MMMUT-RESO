"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cnavbar from "@/components/web/clubscomponents/Cnavbar";
import Footer from "@/components/web/Footer";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const MeetOurClubs = () => {
  const router = useRouter();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isClubAdmin, setIsClubAdmin] = useState(false);
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const response = await fetch(
          "https://server-mmmut-xyz.onrender.com/api/v1/clubs/get-clubs"
        );
        const data = await response.json();
        const isAdmin = localStorage.getItem("isClubAdmin") === "true";
        setIsClubAdmin(isAdmin); // Set admin status
        setClubs(data); // Assuming data is an array of clubs
        setLoading(false); // Set loading to false after data is fetched
      } catch (error) {
        console.error("Error fetching clubs:", error);
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);

  if (!Array.isArray(clubs)) {
    return <div>Error: Clubs data is not an array.</div>;
  }

  const handleCardClick = (club) => {
    // Define routes based on clubName or any other identifier
    const clubRoutes = {
      "Coders & Developers Club": "/clubs/cdc",
      "Computer Engineering Society": "/clubs/ces",
      // Add more club routes here
    };

    const route = clubRoutes[club.clubName] || `/clubs/${club._id}`;
    router.push(route);
  };

  const handleAddClubClick = () => {
    router.push("/clubs/add-new"); // Navigate to add new club page
  };

  // Improved SkeletonCard component
  const SkeletonCard = () => (
    <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg animate-pulse">
      <div className="relative w-64 h-64 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
        <svg
          className="w-12 h-12 text-gray-400"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 16 20"
        >
          <path d="M14.066 0H7v5a2 2 0 0 1-2 2H0v11a1.97 1.97 0 0 0 1.934 2h12.132A1.97 1.97 0 0 0 16 18V2a1.97 1.97 0 0 0-1.934-2ZM10.5 6a1.5 1.5 0 1 1 0 2.999A1.5 1.5 0 0 1 10.5 6Zm2.221 10.515a1 1 0 0 1-.858.485h-8a1 1 0 0 1-.9-1.43L5.6 10.039a.978.978 0 0 1 .936-.57 1 1 0 0 1 .9.632l1.181 2.981.541-1a.945.945 0 0 1 .883-.522 1 1 0 0 1 .879.529l1.832 3.438a1 1 0 0 1-.031.988Z" />
          <path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.98 2.98 0 0 0 .13 5H5Z" />
        </svg>
      </div>
      <div className="mt-4 w-48 h-4 bg-gray-700 rounded"></div>
      <div className="mt-2 w-32 h-4 bg-gray-700 rounded"></div>
    </div>
  );

  return (
    <>
      <header className="text-gray-400 body-font mt-12">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-between">
            <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
              Meet Our{" "}
              <span className="underline underline-offset-3 decoration-8 decoration-blue-400 dark:decoration-blue-600">
                Clubs
              </span>
            </h1>
            {isClubAdmin && (
              <button
                onClick={handleAddClubClick}
                className="ml-4 px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300 flex items-center gap-2"
              >
                <img
                  src="https://www.svgrepo.com/show/522237/plus.svg"
                  alt="Add club"
                  className="w-6 h-6"
                />
                Add New Club
              </button>
            )}
          </nav>
        </div>
      </header>
      <div className="text-white  rounded-md flex items-center justify-center py-2">
        <div className="container mx-auto px-4">
          {loading ? (
            // Show skeletons while loading
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {Array(8)
                .fill(0)
                .map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
            </div>
          ) : clubs.length === 0 ? (
            <>
              <div className="text-center justify-center text-xl">
                No Clubs Found
              </div>
              <div className="justify-center flex m-3">
                <img
                  className="w-40 h-40 justify-center flex items-center"
                  src="https://res.cloudinary.com/dp3zpbloe/image/upload/v1729246467/nzgxtfwlcim3742xyohw.gif"
                ></img>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {clubs.map((club) => (
                <div
                  key={club._id}
                  className="flex flex-col items-center cursor-pointer mb-4 bg-gray-800 p-6 rounded-lg shadow-lg hover:bg-gray-700 transition-transform transform hover:scale-105"
                  onClick={() => handleCardClick(club)}
                >
                  <div className="relative w-64 h-64 rounded-full bg-gradient-to-r from-white-400 to-white-500 flex items-center justify-center overflow-hidden shadow-lg scaling">
                    {club.clubLogoUrl ? (
                      <img
                        src={club.clubLogoUrl}
                        alt={`${club.clubName} Logo`}
                        className="w-64 h-64 rounded-full"
                      />
                    ) : (
                      <Avatar
                        className="w-12 h-12 " // Adjust size as needed
                        name={club.clubName} // Use club name for the avatar label
                        // Optionally, you can use initials if desired
                      >
                        <span>no logo</span>
                        <AvatarImage />
                      </Avatar>
                    )}
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-center text-white">
                    {club.clubName}
                  </h2>

                  <p className="text-center text-gray-400">
                    Type of Club: {club.clubType}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default MeetOurClubs;
