"use client";
import React, { useEffect, useState } from "react";
import Cnavbar from "@/components/web/clubscomponents/Cnavbar";

const EventDetails = () => {
  const [id, setId] = useState(null);
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state

  useEffect(() => {
    const currentUrl = window.location.pathname;
    const clubId = currentUrl.split("/")[2];
    setId(clubId);

    if (clubId) {
      const fetchClubDetails = async () => {
        try {
          const response = await fetch(
            `http://localhost:5911/api/v1/clubs/${clubId}`
          );
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          const data = await response.json();
          setClub(data);
        } catch (error) {
          console.error("Error fetching club details:", error);
        } finally {
          setLoading(false); // Set loading to false after the fetch
        }
      };

      fetchClubDetails();
    }
  }, []);

  return (
    <>
      <Cnavbar />
      <div className="text-white">
        {loading ? (
          <p className="text-lg">Loading...</p>
        ) : (
          club && (
            <>
              <h1 class="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
                <span class="text-blue-600 dark:text-blue-500 m-3 py-3 mt-3">
                  {club.clubName}{" "}
                </span>
                Upcoming Events
              </h1>
              <p className="text-lg mt-2">Date: 12/12/2022</p>
              <p className="text-lg mt-2">Time: 12:00 PM</p>
              <p className="text-lg mt-2">Venue: Conference Hall</p>
              <p className="text-lg mt-2">
                Description: Lorem ipsum dolor sit amet, consectetur adipiscing
                elit. Nullam in nunc{" "}
              </p>
            </>
          )
        )}
      </div>
    </>
  );
};

export default EventDetails;
