"use client";
import React, { useState, useEffect } from "react";
import MeetingTypelist from "./ResourcesList";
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

export const getServerSideProps = async () => {
  return {
    props: {}, // No data to pass for now
  };
};

const Info = () => {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  // Function to get a random quote
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotesData.length);
    const selectedQuote = quotesData[randomIndex];

    setQuote(selectedQuote.quote);
    setAuthor(selectedQuote.author);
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

    getRandomQuote(); // Fetch the quote only once when the component mounts

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <Head>
        <title>MMMUT RESO - Academic Companion</title>
        <meta
          name="description"
          content="MMMUT RESO - Find all your study materials in one place. Keep track of your time and resources effortlessly."
        />
        <meta
          name="keywords"
          content="MMMUT, Resources, Study Material, Academic Companion"
        />
        <meta name="author" content="MMMUT" />
        <meta property="og:title" content="MMMUT RESO - Academic Companion" />
        <meta
          property="og:description"
          content="Find all your study materials in one place. Keep track of your time and resources effortlessly."
        />
        <meta property="og:image" content="/path-to-image.jpg" />
        <meta property="og:type" content="website" />
      </Head>

      <section className="flex flex-col gap-5 pt-16 text-white">
        <div className="h-[303px] w-full rounded-[20px] bg-hero bg-cover">
          <div className="flex h-full flex-col justify-between max-md:px-5 max-md:py-8 lg:p-11">
            <h1 className="mb-4 text-xl font-extrabold text-gray-900 dark:text-white md:text-5xl lg:text-4xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3f517a] to-[#6b8ac5] ">
                MMMUT RESO
              </span>
              <span className="px-2">
                Your{" "}
                <span className="underline underline-offset-3 decoration-8 decoration-blue-400 dark:decoration-blue-600 bg-clip-text text-transparent bg-gradient-to-r from-[#60528a] to-[#6b8ac5]">
                  Academic Companion
                </span>
              </span>
            </h1>
            <p className="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400">
              Find all your study materials in one place.
            </p>
            <div className="flex justify-between flex-col py-1 gap-4 lg:flex-row lg:items-start lg:gap-8">
              {/* Time and Date */}
              <div>
                <h1 className="text-4xl font-extrabold lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-[#41907b] to-[#6b8ac5]">
                  {time}
                </h1>
                <p className="text-lg font-medium text-sky-1 lg:text-2xl bg-clip-text text-transparent bg-gradient-to-r from-[#41907b] to-[#6b8ac5]">
                  {date}
                </p>
              </div>

              {/* Quote Section */}
              <div className="lg:text-right m-5 max-lg:mt-4">
                <p className="text-lg italic lg:text-xl">{quote}</p>
                {author && (
                  <p className="mt-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
                    — {author}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <h1 className="flex items-center text-5xl font-extrabold dark:text-white">
          Available
          <span className="bg-blue-100 text-blue-800 text-2xl font-semibold me-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 ms-2">
            RESOURCES
          </span>
        </h1>
        <ResourcesList />
        <ImpLink />
      </section>
    </>
  );
};

export default Info;
