"use client"; // Ensure client-side rendering

import React, { useEffect, useState } from "react";
import Head from "next/head";
import ClubLayout from "@/components/web/clubscomponents/clubsLayout";
import Cnavbar from "@/components/web/clubscomponents/Cnavbar";

const ClubDetails = () => {
  const [id, setId] = useState(null);
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Manually extract the 'id' from the URL
    const currentUrl = window.location.pathname; // Get the full path (e.g., '/clubs/[id]')
    const clubId = currentUrl.split("/")[2]; // Extract the 'id' from the URL path
    setId(clubId);

    if (clubId) {
      const fetchClubDetails = async () => {
        try {
          const response = await fetch(
            `http://localhost:5911/api/v1/clubs/${clubId}`
          );
          const data = await response.json();
          setClub(data);
          setLoading(false);
        } catch (error) {
          console.error("Error fetching club details:", error);
          setLoading(false);
        }
      };

      fetchClubDetails();
    }
  }, []);

  // Function to format date to Indian format DD/MM/YYYY
  const formatDateToIndian = (dateString) => {
    const date = new Date(dateString);
    if (!isNaN(date)) {
      return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    }
    return "Invalid Date";
  };

  if (loading) {
    return (
      <div className="container mx-auto mt-10 px-4">
        <div role="status" className="max-w-sm animate-pulse">
          <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-48 mb-4"></div>
          <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[360px] mb-2.5"></div>
          <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 mb-2.5"></div>
          <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[330px] mb-2.5"></div>
          <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[300px] mb-2.5"></div>
          <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[360px]"></div>
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-red-500 text-2xl">Error: Club not found</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{club.clubName} Details</title>
        <meta name="description" content={`Details of ${club.clubName}`} />
      </Head>

      {/* Navbar with Club's Logo */}
      <Cnavbar image={club.clubLogoUrl} clubId={id} />

      <div className="container mx-auto mt-8 px-4">
        <div className="text-white flex flex-col items-center">
          {/* Club Logo */}
          <img
            src={club.clubLogoUrl || "/default-logo.png"}
            alt={`${club.clubName} Logo`}
            className="w-40 h-40 object-cover rounded-full shadow-lg"
          />

          {/* Club Name */}
          <h1 className="text-5xl font-bold mt-4">{club.clubName}</h1>

          {/* Club Description */}
          <p className="text-lg text-gray-400 mt-2 max-w-2xl text-center">
            {club.clubDescription}
          </p>

          {/* Club Info */}
          <div className="mt-6 text-lg">
            <p>
              <strong>Club Head: </strong>
              {club.clubHead}
            </p>
            <p className="mt-2">
              <strong>Contact Email: </strong>
              <a href={`mailto:${club.clubEmail}`} className="text-indigo-400">
                {club.clubEmail}
              </a>
            </p>
            <p className="mt-2">
              <strong>Contact Number: </strong>
              <a href={`tel:${club.clubContact}`} className="text-indigo-400">
                {club.clubContact}
              </a>
            </p>
            <p className="mt-2">
              <strong>Club Type: </strong>
              {club.clubType}
            </p>
          </div>

          {/* Club Creation and Update Time */}
          <div className="mt-6 text-sm text-gray-500">
            <p>Created on: {formatDateToIndian(club.createdAt)}</p>
            <p>Last updated: {formatDateToIndian(club.updatedAt)}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClubDetails;
