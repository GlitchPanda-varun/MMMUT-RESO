"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Cnavbar = () => {
  const [id, setId] = useState(null); // Use state for ID
  const [isClubAdmin, setIsClubAdmin] = useState(false);
  const [club, setClub] = useState({});
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    // Manually extract the 'id' from the URL
    const currentUrl = window.location.pathname; // Get the full path (e.g., '/clubs/[id]')
    const clubId = currentUrl.split("/")[2]; // Extract the 'id' from the URL path
    setId(clubId);

    const adminStatus = localStorage.getItem("isClubAdmin") === "true";
    setIsClubAdmin(adminStatus);
  }, []);

  useEffect(() => {
    const fetchClubDetails = async () => {
      if (!id) return; // Return early if id is not available

      try {
        const response = await fetch(
          `https://server-mmmut-xyz.onrender.com/api/v1/clubs/${id}`
        );
        const data = await response.json();
        setClub(data);
      } catch (error) {
        console.error("Error fetching club details:", error);
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };

    if (id) {
      fetchClubDetails(); // Fetch club details when ID is available
    }
  }, [id]);

  return (
    <nav className="bg-gray-900 shadow shadow-gray-800 w-full rounded-md px-8 mt-10 flex justify-center">
      <div className="md:h-16 h-28 mx-auto md:px-4 container flex items-center justify-between flex-wrap md:flex-nowrap">
        {/* Club Logo and Name */}
        <div className="text-indigo-500 md:order-1 flex items-center">
          {loading ? ( // Show loading state
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
          ) : (
            <>
              {club.clubLogoUrl ? (
                <img
                  src={club.clubLogoUrl}
                  alt={`${club.name} logo`}
                  className="h-10 w-10 object-cover rounded-full mr-2"
                />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                  />
                </svg>
              )}
              <span className="text-lg font-semibold">
                {loading ? "Loading..." : club.name}
              </span>
            </>
          )}
        </div>

        {/* Center Navbar Links */}
        <div className="text-gray-500 order-3 w-full flex justify-center md:order-2">
          <ul className="flex space-x-8 font-semibold">
            <li className="md:px-4 md:py-2 hover:text-indigo-400">
              <Link href="/clubs/">Home</Link>
            </li>
            <li className="md:px-4 md:py-2 hover:text-indigo-400">
              <Link href={`/clubs/${id}/events`}>Events</Link>
            </li>

            {/* Add Event Link (Visible for Club Admins) */}
            {isClubAdmin && (
              <>
                <li className="md:px-4 md:py-2 hover:text-indigo-400">
                  <Link href="/clubs/admin">Add Event</Link>
                </li>
                <li className="md:px-4 md:py-2 hover:text-indigo-400">
                  <Link href="/clubs/cadmin">Club Dashboard</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Cnavbar;
