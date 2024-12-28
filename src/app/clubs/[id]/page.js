"use client"; // Ensure client-side rendering

import React, { useEffect, useState } from "react";
import Head from "next/head";
import ClubLayout from "../../../components/web/clubscomponents/clubsLayout";
import Cnavbar from "../../../components/web/clubscomponents/Cnavbar";
import ReactMarkdown from "react-markdown";
import gfm from "remark-gfm"; // For GitHub Flavored Markdown
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { solarizedlight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { InstagramLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { IoLogoFacebook } from "react-icons/io5";
import { LinkedinIcon } from "lucide-react";
import Footer from "../../../components/web/Footer";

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

  const socialLinks = {
    facebook: "club.clubFacebook",
    instagram: "club.clubInstagram",
    linkedin: "club.clubLinkedin",
  };

  return (
    <>
      <Head>
        <title>{club.clubName} Details</title>
        <meta name="description" content={`Details of ${club.clubName}`} />
      </Head>

      <Cnavbar image={club.clubLogoUrl} clubId={id} />

      <div className="container mx-auto m-2 p-4 rounded-xl border-[1px] border-[hsl(var(--secondary))]">
        <div className="text-white flex flex-col items-center p-1">
          <div className="flex flex-col items-center">
            {/* Club Logo */}
            <div className="flex gap-6 items-center justify-center">
              <img
                src={club.clubLogoUrl || "/default-logo.png"}
                alt={`${club.clubName} Logo`}
                className="w-40 h-40 object-cover rounded-full shadow-lg border-[1px] border-[hsl(var(--secondary))]"
              />

              <div className="flex flex-col gap-6">
                <h1 className="text-5xl font-bold mt-4">{club.clubName}</h1>
                <p className="text-lg">
                  Email:{" "}
                  <a
                    href={`mailto:${club.clubEmail}`}
                    className="font-medium text-blue-400"
                  >
                    {club.clubEmail}
                  </a>
                  <br />
                  Phone:{" "}
                  <span className="font-medium">
                    {club.clubContact || "N.A"}
                  </span>
                  <br />
                  Website:{" "}
                  <a
                    href={club.clubWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-400"
                  >
                    {club.clubWebsite || "N.A"}
                  </a>
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              {/* <div class="absolute left-0 bottom-0 h-24 w-24 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60   blur-3xl"></div> */}

              {/* Club Description */}
              <div className="markdown-body text-sm mt-4 max-w-2xl font-sans text-gray-300 flex flex-col gap-2 space-x-2">
                <div>
                  <h1 className="text-3xl font-bold">About {club.clubName}</h1>
                </div>
                <div>
                  <ReactMarkdown
                    remarkPlugins={[gfm]}
                    components={{
                      p: ({ node, children, ...props }) => (
                        <p className="my-4" {...props}>
                          {children}
                        </p>
                      ),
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
                      a({ node, inline, className, children, ...props }) {
                        return (
                          <a
                            className="text-blue-300"
                            href={node.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            {...props}
                          >
                            {children}
                            <br />
                          </a>
                        );
                      },
                    }}
                  >
                    {club.clubDescription}
                  </ReactMarkdown>
                </div>
              </div>
              <div className="flex items-center justify-center">
                {/* Connect with Club */}
                <span className="flex gap-2">
                  <InstagramLogoIcon className="w-6 h-6 cursor-pointer hover:scale-105"></InstagramLogoIcon>
                  <IoLogoFacebook className="w-6 h-6 cursor-pointer hover:scale-105"></IoLogoFacebook>
                  <LinkedInLogoIcon className="w-6 h-6 cursor-pointer hover:scale-105"></LinkedInLogoIcon>
                </span>
              </div>
              {/* Club Details */}
              {/* <div className="mt-6 text-lg">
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
              </div> */}
            </div>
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
