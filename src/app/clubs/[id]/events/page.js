"use client";
import Cnavbar from "@/components/web/clubscomponents/Cnavbar";
import React, { useEffect, useState } from "react";

const EventDetails = () => {
  const [club, setClub] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState("");

  useEffect(() => {
    const currentUrl = window.location.pathname; // Get the current URL path
    const clubId = currentUrl.split("/")[2]; // Extract the club ID from the URL path (index 2)
    setId(clubId); // Set the club ID state

    const fetchClubDetails = async () => {
      try {
        const response = await fetch(
          `https://server-mmmut-xyz.onrender.com/api/v1/clubs/${clubId}` // Fetch club details using the club ID
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setClub(data); // Set the club details state
      } catch (error) {
        console.error("Error fetching club details:", error);
      }
    };

    const fetchEvents = async () => {
      try {
        const response = await fetch(
          `http://localhost:5911/api/v1/events/get-events/?clubId=${clubId}`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const eventsData = await response.json();
        setEvents(eventsData); // Set the events state
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false); // Set loading to false after the fetch
      }
    };

    if (clubId) {
      fetchClubDetails(); // Call to fetch club details
      fetchEvents(); // Call to fetch events based on the club ID
    }
  }, []); // Empty dependency array ensures this runs once on component mount

  return (
    <>
      <Cnavbar />
      <div className="container mx-auto p-5">
        {loading ? (
          <p className="text-lg">Loading...</p>
        ) : (
          club && (
            <>
              <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
                <span className="text-blue-600 dark:text-blue-500 m-3 py-3 mt-3">
                  {club.clubName}{" "}
                </span>
                Upcoming Events
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <div
                    key={event._id}
                    className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700"
                  >
                    <a
                      href={event.eventLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        className="rounded-t-lg h-auto w-full object-cover"
                        src={event.posterUrl}
                        alt={event.eventName}
                      />
                    </a>
                    <div className="p-5">
                      <a
                        href={event.eventLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                          {event.eventName}
                        </h5>
                      </a>
                      <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        {event.eventDescription}
                      </p>
                      <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        Location: {event.eventLocation}
                      </p>
                      <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        Date: {new Date(event.eventDate).toLocaleDateString()}
                      </p>
                      <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        Registration Deadline:{" "}
                        {new Date(
                          event.registrationDeadline
                        ).toLocaleDateString()}
                      </p>
                      <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        Created At:{" "}
                        {new Date(event.createdAt).toLocaleDateString()}
                      </p>

                      <a
                        href={event.eventLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      >
                        Read more
                        <svg
                          className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 14 10"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M1 5h12m0 0L9 1m4 4L9 9"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )
        )}
      </div>
    </>
  );
};

export default EventDetails;
