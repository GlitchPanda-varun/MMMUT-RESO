"use client";
import Cnavbar from "../../../../components/web/clubscomponents/Cnavbar";
import React, { useEffect, useState } from "react";

const EventDetails = () => {
  const [club, setClub] = useState("");
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState("");

  useEffect(() => {
    const currentUrl = window.location.pathname;
    const clubId = currentUrl.split("/")[2];
    setId(clubId);

    const fetchClubDetails = async () => {
      try {
        const response = await fetch(
          `https://server-mmmut-xyz.onrender.com/api/v1/clubs/${clubId}`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setClub(data);
      } catch (error) {
        console.error("Error fetching club details:", error);
      }
    };

    const fetchEvents = async () => {
      try {
        const response = await fetch(
          `https://server-mmmut-xyz.onrender.com/api/v1/events/get-events/?clubId=${clubId}`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const eventsData = await response.json();

        const currentDate = new Date();

        const upcoming = eventsData.filter(
          (event) => new Date(event.registrationDeadline) >= currentDate
        );
        const past = eventsData.filter(
          (event) => new Date(event.registrationDeadline) < currentDate
        );

        setUpcomingEvents(upcoming);
        setPastEvents(past);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    if (clubId) {
      fetchClubDetails();
      fetchEvents();
    }
  }, []);

  const EventCard = ({ event }) => (
    <div className="group flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          src={event.posterUrl}
          alt={event.eventName}
        />
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
            {event.eventName}
          </h3>
          <p className="text-gray-200 text-sm line-clamp-2 drop-shadow-lg">
            {event.eventDescription}
          </p>
        </div>
      </div>

      <div className="flex flex-col flex-grow p-6 space-y-4">
        <div className="space-y-3">
          <div className="flex items-center text-gray-600 dark:text-gray-300 group-hover:text-blue-500 transition-colors duration-300">
            <svg
              className="w-5 h-5 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-sm font-medium">{event.eventLocation}</span>
          </div>

          <div className="flex items-center text-gray-600 dark:text-gray-300 group-hover:text-blue-500 transition-colors duration-300">
            <svg
              className="w-5 h-5 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm font-medium">
              {new Date(event.eventDate).toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <div className="flex items-center text-gray-600 dark:text-gray-300 group-hover:text-blue-500 transition-colors duration-300">
            <svg
              className="w-5 h-5 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-sm font-medium">
              Registration Deadline:{" "}
              {new Date(event.registrationDeadline).toLocaleDateString(
                "en-US",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </span>
          </div>
        </div>

        <div className="pt-4 mt-auto">
          <a
            href={`/events/${event._id}`}
            className="group/btn inline-flex w-full items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:outline-none"
          >
            View Event Details
            <svg
              className="w-5 h-5 ml-2 transform group-hover/btn:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Cnavbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
            <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
              Loading events...
            </p>
          </div>
        ) : (
          club && (
            <div className="space-y-16">
              {/* Upcoming Events Section */}
              <section>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                  <div className="flex items-center space-x-3">
                    <span className="inline-block pb-2 border-b-4 border-blue-500">
                      Upcoming Events
                    </span>
                    <span className="text-blue-500 text-2xl">
                      ({upcomingEvents.length})
                    </span>
                  </div>
                </h2>
                {upcomingEvents.length === 0 ? (
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center shadow-md">
                    <svg
                      className="w-16 h-16 mx-auto text-gray-400 mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p className="text-xl text-gray-600 dark:text-gray-300 font-medium">
                      No upcoming events scheduled at the moment.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {upcomingEvents.map((event) => (
                      <EventCard key={event._id} event={event} />
                    ))}
                  </div>
                )}
              </section>

              {/* Past Events Section */}
              <section>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                  <div className="flex items-center space-x-3">
                    <span className="inline-block pb-2 border-b-4 border-red-500">
                      Past Events
                    </span>
                    <span className="text-red-500 text-2xl">
                      ({pastEvents.length})
                    </span>
                  </div>
                </h2>
                {pastEvents.length === 0 ? (
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center shadow-md">
                    <svg
                      className="w-16 h-16 mx-auto text-gray-400 mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-xl text-gray-600 dark:text-gray-300 font-medium">
                      No past events to display.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pastEvents.map((event) => (
                      <EventCard key={event._id} event={event} />
                    ))}
                  </div>
                )}
              </section>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default EventDetails;
