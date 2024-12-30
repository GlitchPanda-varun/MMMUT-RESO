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
import { LinkedinIcon, Mail, Phone, Globe } from "lucide-react";
import Footer from "../../../components/web/Footer";

const LoadingSkeleton = () => (
  <div className="container mx-auto p-4 sm:p-6">
    <div className="flex flex-col md:flex-row gap-6 items-start animate-pulse">
      {/* Logo Skeleton - More modern sizing */}
      <div className="relative group w-28 sm:w-36 md:w-44 mx-auto md:mx-0">
        <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-2xl bg-gray-800/50 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
      </div>

      {/* Info Skeleton - Better spacing */}
      <div className="flex-1 space-y-4 w-full">
        <div className="h-8 sm:h-10 bg-gray-800/50 backdrop-blur-sm rounded-lg w-3/4"></div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center space-x-4">
              <div className="h-4 bg-gray-800/50 backdrop-blur-sm rounded w-20"></div>
              <div className="h-4 bg-gray-800/50 backdrop-blur-sm rounded flex-1"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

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
    return <LoadingSkeleton />;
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

      <div className="bg-gradient-to-b from-[hsl(var(--background))] to-[hsl(var(--background))] relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />

        <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
          <div className="backdrop-blur-xl bg-black/40 rounded-2xl border border-white/10 shadow-2xl transition-all duration-300">
            <div className="p-6 sm:p-8 md:p-10">
              {/* Header Section */}
              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
                {/* Club Logo with modern hover effects */}
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-500"></div>
                  <div className="relative">
                    <img
                      src={club.clubLogoUrl || "/default-logo.png"}
                      alt={`${club.clubName} Logo`}
                      className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-2xl shadow-2xl border border-white/20 transform transition duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Club Info with modern animations */}
                <div className="flex-1 space-y-6 sm:space-y-8">
                  <div className="space-y-3 text-center md:text-left">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] animate-gradient leading-tight">
                      {club.clubName}
                    </h1>
                    <p className="text-gray-400 text-base sm:text-lg font-medium">
                      Empowering students through innovation and creativity
                    </p>
                  </div>

                  {/* Contact Grid - Modern layout */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      {
                        label: "Email",
                        value: club.clubEmail,
                        type: "email",
                        icon: Mail,
                        mobileLabel: "Mail",
                      },
                      {
                        label: "Phone",
                        value: club.clubContact || "N.A",
                        type: "text",
                        icon: Phone,
                        mobileLabel: "Call",
                      },
                      {
                        label: "Website",
                        value: club.clubWebsite || "N.A",
                        type: "link",
                        icon: Globe,
                        mobileLabel: "Visit",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="group relative overflow-hidden rounded-xl bg-white/[0.05] backdrop-blur-md border border-white/[0.05] p-4 transition-all duration-300 hover:bg-white/[0.08] hover:border-white/[0.1]"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] opacity-0 group-hover:opacity-10 transition-opacity" />

                        {/* Desktop View */}
                        <div className="hidden sm:block">
                          <p className="font-medium text-gray-400 text-sm mb-1">
                            {item.label}
                          </p>
                          {item.type === "email" ? (
                            <a
                              href={`mailto:${item.value}`}
                              className="text-blue-400 hover:text-blue-300 transition-colors truncate block"
                            >
                              {item.value}
                            </a>
                          ) : item.type === "link" ? (
                            <a
                              href={item.value}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-400 hover:text-blue-300 transition-colors truncate block"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <span className="truncate block">{item.value}</span>
                          )}
                        </div>

                        {/* Mobile View with Modern Icons */}
                        <div className="sm:hidden flex flex-col items-center justify-center py-2">
                          {item.type === "email" ? (
                            <a
                              href={`mailto:${item.value}`}
                              className="flex flex-col items-center gap-2 text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-105"
                            >
                              <item.icon
                                className="w-6 h-6"
                                strokeWidth={1.5}
                              />
                              <span className="text-xs font-medium">
                                {item.mobileLabel}
                              </span>
                            </a>
                          ) : item.type === "link" ? (
                            <a
                              href={item.value}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex flex-col items-center gap-2 text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-105"
                            >
                              <item.icon
                                className="w-6 h-6"
                                strokeWidth={1.5}
                              />
                              <span className="text-xs font-medium">
                                {item.mobileLabel}
                              </span>
                            </a>
                          ) : (
                            <a
                              href={`tel:${item.value}`}
                              className="flex flex-col items-center gap-2 text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-105"
                            >
                              <item.icon
                                className="w-6 h-6"
                                strokeWidth={1.5}
                              />
                              <span className="text-xs font-medium">
                                {item.mobileLabel}
                              </span>
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description Section - Modern card */}
              <div className="mt-12 sm:mt-16">
                <h2 className="text-2xl sm:text-3xl font-bold mb-8 relative text-center md:text-left">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]">
                    About {club.clubName}
                  </span>
                  <div className="absolute bottom-0 left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 h-0.5 w-24 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]"></div>
                </h2>
                <div className="prose prose-invert max-w-none prose-sm sm:prose-base md:prose-lg bg-white/[0.05] backdrop-blur-md rounded-xl border border-white/[0.05] p-6 sm:p-8 hover:bg-white/[0.08] transition-all duration-300">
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

              {/* Social Links - Modern styling */}
              <div className="mt-12 flex justify-center">
                <div className="flex gap-6 items-center">
                  {[
                    {
                      icon: InstagramLogoIcon,
                      href: club.clubInstagram,
                      hoverColor: "hover:text-pink-500",
                    },
                    {
                      icon: IoLogoFacebook,
                      href: club.clubFacebook,
                      hoverColor: "hover:text-blue-600",
                    },
                    {
                      icon: LinkedInLogoIcon,
                      href: club.clubLinkedin,
                      hoverColor: "hover:text-blue-500",
                    },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`transform transition-all duration-300 hover:scale-110 text-gray-400 ${social.hoverColor} p-2 rounded-full bg-white/[0.05] backdrop-blur-md border border-white/[0.05] hover:bg-white/[0.08]`}
                    >
                      <social.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ClubDetails;
