"use client";

import React, { useEffect, useState } from "react";
import Head from "next/head";
import ClubLayout from "@/components/web/clubscomponents/clubsLayout";
import Cnavbar from "@/components/web/clubscomponents/Cnavbar";
import ReactMarkdown from "react-markdown";
import gfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { solarizedlight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { InstagramLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { IoLogoFacebook } from "react-icons/io5";
import { LinkedinIcon } from "lucide-react";
import Footer from "@/components/web/Footer";

const ClubDetails = () => {
  const [id, setId] = useState(null);
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUrl = window.location.pathname;
    const clubId = currentUrl.split("/")[2];
    setId(clubId);

    if (clubId) {
      const fetchClubDetails = async () => {
        try {
          const response = await fetch(
            `https://server-mmmut-xyz.onrender.com/api/v1/clubs/${clubId}`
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
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-300"></div>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="bg-red-500 text-white p-5 rounded-lg">
          <h2 className="text-3xl font-bold">Club not found</h2>
          <p>Please check the URL or try again later.</p>
        </div>
      </div>
    );
  }

  const socialLinks = {
    facebook: "club.clubFacebook",
    instagram: "club.clubInstagram",
    linkedin: "club.clubLinkedin",
  };

  return (
    <>
      <Head>
        <title>{club.clubName} - Club Details</title>
        <meta name="description" content={`Details of ${club.clubName}`} />
      </Head>

      <Cnavbar image={club.clubLogoUrl} clubId={id} />

      <div className="container mx-auto mt-8 px-4">
        <div className="text-white flex flex-col items-center">
          <img
            src={club.clubLogoUrl || "/default-logo.png"}
            alt={`${club.clubName} Logo`}
            className="w-40 h-40 object-cover rounded-full shadow-lg"
          />
          <h1 className="text-5xl font-bold mt-4">{club.clubName}</h1>

          <div className="markdown-body text-lg text-gray-400 mt-4 max-w-2xl ">
            <ReactMarkdown
              remarkPlugins={[gfm]}
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "");
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={solarizedlight}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {club.clubDescription}
            </ReactMarkdown>
          </div>

          <div className="mt-6 text-lg">
            <p>
              <strong>Club Head: </strong>
              {club.clubHead}
            </p>
            <p className="mt-2">
              <strong>Contact Email: </strong>
              <a
                href={`mailto:${club.clubEmail}`}
                className="text-indigo-400 hover:underline"
              >
                {club.clubEmail}
              </a>
            </p>
            <p className="mt-2">
              <strong>Contact Number: </strong>
              <a
                href={`tel:${club.clubContact}`}
                className="text-indigo-400 hover:underline"
              >
                {club.clubContact}
              </a>
            </p>
            <p className="mt-2">
              <strong>Club Type: </strong>
              {club.clubType}
            </p>
          </div>

          {/* <div className="mt-6 text-sm text-gray-500">
            <p>Created on: {formatDateToIndian(club.createdAt)}</p>
            <p>Last updated: {formatDateToIndian(club.updatedAt)}</p>
          </div> */}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ClubDetails;
