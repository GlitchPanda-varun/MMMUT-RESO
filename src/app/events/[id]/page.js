"use client";
import React, { useEffect, useState } from "react";
import Cnavbar from "../../../components/web/clubscomponents/Cnavbar";
import { useRouter } from "next/navigation";

const EventDetailsPage = () => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registrationStatus, setRegistrationStatus] = useState("available"); // available, closed, registered
  const router = useRouter();

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const eventId = window.location.pathname.split("/")[2];
        const response = await fetch(
          `https://server-mmmut-xyz.onrender.com/api/v1/events/${eventId}`
        );
        if (!response.ok) throw new Error("Event not found");
        const data = await response.json();
        setEvent(data);

        // Check registration status
        const deadline = new Date(data.registrationDeadline);
        const now = new Date();
        if (now > deadline) {
          setRegistrationStatus("closed");
        }
      } catch (error) {
        console.error("Error fetching event:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, []);

  const handleRegister = async () => {
    // Implement registration logic here
    console.log("Registration clicked");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Cnavbar />
        <div className="flex flex-col items-center justify-center h-[80vh] space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
          <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
            Loading event details...
          </p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Cnavbar />
        <div className="flex flex-col items-center justify-center h-[80vh] space-y-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Event Not Found
            </h2>
            <button
              onClick={() => router.back()}
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              ← Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Cnavbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
          {/* Hero Section */}
          <div className="relative h-96">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10" />
            <img
              src={event.posterUrl}
              alt={event.eventName}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {event.eventName}
              </h1>
              <p className="text-lg text-gray-200 drop-shadow-lg max-w-3xl">
                {event.eventDescription}
              </p>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Event Details */}
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Event Details
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InfoCard
                      icon={
                        <svg
                          className="w-6 h-6"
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
                      }
                      title="Event Date"
                      value={new Date(event.eventDate).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )}
                    />
                    <InfoCard
                      icon={
                        <svg
                          className="w-6 h-6"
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
                      }
                      title="Location"
                      value={event.eventLocation}
                    />
                  </div>
                </div>
              </section>

              {/* Additional Information */}
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Additional Information
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p>
                    {event.additionalInfo ||
                      "No additional information available."}
                  </p>
                </div>
              </section>
            </div>

            {/* Registration Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6 sticky top-8 space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Registration Details
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Registration Deadline
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {new Date(
                        event.registrationDeadline
                      ).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Status
                    </span>
                    <span
                      className={`font-medium ${
                        registrationStatus === "available"
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {registrationStatus === "available" ? "Open" : "Closed"}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleRegister}
                  disabled={registrationStatus !== "available"}
                  className={`w-full px-6 py-3 text-sm font-semibold text-white rounded-xl transition-all duration-300 ${
                    registrationStatus === "available"
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transform hover:scale-[1.02]"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                >
                  {registrationStatus === "available"
                    ? "Register Now"
                    : "Registration Closed"}
                </button>

                {event.eventLink && (
                  <a
                    href={event.eventLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-6 py-3 text-sm font-semibold text-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all duration-300"
                  >
                    Visit Event Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, title, value }) => (
  <div className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
    <div className="text-blue-500 dark:text-blue-400">{icon}</div>
    <div>
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {title}
      </h3>
      <p className="mt-1 text-base font-semibold text-gray-900 dark:text-white">
        {value}
      </p>
    </div>
  </div>
);

export default EventDetailsPage;
