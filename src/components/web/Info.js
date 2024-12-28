"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ResourcesList from "./ResourcesList";
import ImpLink from "./ImpLink";
import Head from "next/head";

const quotesData = [
  {
    quote: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
  },
  {
    quote: "Success is not final; failure is not fatal: courage counts.",
    author: "Winston Churchill",
  },
  {
    quote: "What lies behind us and what lies before us are tiny matters.",
    author: "Ralph Waldo Emerson",
  },
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
];

const Info = () => {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const heroVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      });
      const formattedDate = new Intl.DateTimeFormat("en-IN", {
        dateStyle: "full",
        timeZone: "Asia/Kolkata",
      }).format(now);

      setTime(formattedTime);
      setDate(formattedDate);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    const randomIndex = Math.floor(Math.random() * quotesData.length);
    setQuote(quotesData[randomIndex].quote);
    setAuthor(quotesData[randomIndex].author);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="flex flex-col gap-8 text-white">
      {/* Enhanced Hero Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={heroVariants}
        className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gray-900 to-black"
      >
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-lg" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-grid-white/[0.02]" />

        <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:py-20">
          {/* Enhanced Header Content */}
          <motion.div
            variants={itemVariants}
            className="max-w-4xl mx-auto text-center mb-12 space-y-6"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="inline-block"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-gradient">
                  Welcome to
                </span>
                <span className="block mt-3">
                  {/* Your{" "} */}
                  <span className="relative inline-block">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-gradient">
                      MMMUT Resources
                    </span>
                    <motion.span
                      className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                    />
                  </span>
                </span>
              </h1>
            </motion.div>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed"
            >
              Find all your study materials in one place, organized and
              accessible.
            </motion.p>
          </motion.div>

          {/* Enhanced Time and Quote Section */}
          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto"
          >
            {/* Enhanced Time Display */}
            <motion.div
              whileHover={{ scale: 1.02, translateY: -5 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="group bg-gray-800/40 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 
                         shadow-lg hover:shadow-blue-500/10 hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="text-center">
                <h2
                  className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 
                             bg-clip-text text-transparent mb-4 tracking-tight group-hover:animate-gradient"
                >
                  {time}
                </h2>
                <p className="text-xl text-gray-300 font-light group-hover:text-gray-200 transition-colors">
                  {date}
                </p>
              </div>
            </motion.div>

            {/* Enhanced Quote Display */}
            <motion.div
              whileHover={{ scale: 1.02, translateY: -5 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="group bg-gray-800/40 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 
                         shadow-lg hover:shadow-purple-500/10 hover:border-purple-500/50 transition-all duration-300 
                         flex flex-col justify-center"
            >
              <blockquote className="text-center">
                <p
                  className="text-lg md:text-xl italic text-gray-300 mb-4 font-light leading-relaxed 
                            group-hover:text-gray-200 transition-colors"
                >
                  &quot;{quote}&ldquo;
                </p>
                <footer className="text-sm text-gray-400 font-medium group-hover:text-gray-300 transition-colors">
                  — {author}
                </footer>
              </blockquote>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Resources Section */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        <ImpLink />
        <div className="flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Available Resources
          </h2>
          <span className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium border border-blue-500/20">
            Latest Updates
          </span>
        </div>
        <ResourcesList />
      </motion.div>
    </section>
  );
};

export default Info;
