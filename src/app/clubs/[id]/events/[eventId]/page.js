"use client";
import React, { useState } from "react";
import Cnavbar from "../../../../../components/web/clubscomponents/Cnavbar";
import { useRouter } from "next/navigation";

const dummyEvent = {
  _id: "1",
  eventName: "Tech Innovation Summit 2024",
  eventDescription:
    "Join us for a two-day immersive experience exploring the latest technological innovations and future trends. Connect with industry leaders, participate in hands-on workshops, and showcase your projects.",
  posterUrl:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3",
  eventDate: "2024-04-15T09:00:00",
  registrationDeadline: "2024-04-10T23:59:59",
  eventLocation: "Main Auditorium, MMMUT Campus",
  eventLink: "https://example.com/tech-summit",
  organizer: "MMMUT RESOURCES",
  additionalInfo: `
    🎯 Event Highlights:
    • Keynote speeches from industry experts
    • Interactive workshops and panel discussions
    • Project showcase competition
    • Networking opportunities
    • Certificate of participation

    📝 Registration Details:
    • Early bird registration until March 25
    • Limited seats available
    • Teams of 2-4 members allowed

    🏆 Prizes:
    • First Prize: ₹15,000
    • Second Prize: ₹10,000
    • Third Prize: ₹5,000
    • Special mentions and sponsored goodies

    For queries, contact:
    Email: tech.summit@mmmut.ac.in
    Phone: +91 9876543210
  `,
  schedule: [
    { time: "09:00 AM", activity: "Registration & Breakfast" },
    { time: "10:00 AM", activity: "Opening Ceremony" },
    { time: "11:00 AM", activity: "Keynote Session" },
    { time: "01:00 PM", activity: "Lunch Break" },
    { time: "02:00 PM", activity: "Workshop Sessions" },
    { time: "04:00 PM", activity: "Project Showcase" },
    { time: "05:30 PM", activity: "Prize Distribution" },
  ],
};

const EventDetailsPage = () => {
  const [event] = useState(dummyEvent);
  const [registrationStatus] = useState("available");
  const router = useRouter();

  const handleBack = () => {
    const pathParts = window.location.pathname.split("/");
    const clubId = pathParts[2];
    router.push(`/clubs/${clubId}/events`);
  };

  return (
    <div className=" bg-gray-50 dark:bg-gray-900">
      <Cnavbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back button */}
        <button
          onClick={handleBack}
          className="inline-flex items-center text-blue-500 hover:text-blue-600 font-medium mb-6 group"
        >
          <svg
            className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Events
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
          {/* Hero Section */}
          <div className="relative h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10" />
            <img
              src={event.posterUrl}
              alt={event.eventName}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <div className="inline-flex items-center px-4 py-2 bg-blue-500/80 backdrop-blur-sm rounded-lg text-white text-sm mb-4">
                <span>{event.organizer}</span>
              </div>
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InfoCard
                    icon={<CalendarIcon />}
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
                    icon={<LocationIcon />}
                    title="Location"
                    value={event.eventLocation}
                  />
                </div>

                {/* Schedule */}
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Event Schedule
                  </h3>
                  <div className="space-y-4">
                    {event.schedule.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                      >
                        <div className="flex-shrink-0 w-24 text-sm font-medium text-gray-600 dark:text-gray-300">
                          {item.time}
                        </div>
                        <div className="flex-1 text-gray-900 dark:text-white">
                          {item.activity}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Additional Information */}
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Additional Information
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-gray-600 dark:text-gray-300">
                    {event.additionalInfo}
                  </pre>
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

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                    <button
                      onClick={() => console.log("Register clicked")}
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
                        className="block w-full mt-4 px-6 py-3 text-sm font-semibold text-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all duration-300"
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

const CalendarIcon = () => (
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
);

const LocationIcon = () => (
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
);

export default EventDetailsPage;
