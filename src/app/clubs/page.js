"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import { metadata } from "./metadata";
import Cnavbar from "../../components/web/clubscomponents/Cnavbar";
import Footer from "../../components/web/Footer";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "../../components/ui/avatar";
import Lottie from "../../components/web/clubscomponents/LottiePlayer";
import { Edit2, Edit2Icon } from "lucide-react";

const MeetOurClubs = () => {
  const router = useRouter();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isClubAdmin, setIsClubAdmin] = useState(false);
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const response = await fetch(
          "https://server-mmmut-xyz.onrender.com/api/v1/clubs/get-clubs"
        );
        const data = await response.json();
        const isAdmin = localStorage.getItem("isClubAdmin") === "true";
        setIsClubAdmin(isAdmin); // Set admin status
        setClubs(data); // Assuming data is an array of clubs
        setLoading(false); // Set loading to false after data is fetched
      } catch (error) {
        console.error("Error fetching clubs:", error);
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);

  if (!Array.isArray(clubs)) {
    return <div>Error: Clubs data is not an array.</div>;
  }

  const handleCardClick = (club) => {
    // Define routes based on clubName or any other identifier
    const clubRoutes = {};

    const route = clubRoutes[club.clubName] || `/clubs/${club._id}`;
    router.push(route);
  };

  const handleAddClubClick = () => {
    router.push("/clubs/add-new"); // Navigate to add new club page
  };

  // Improved SkeletonCard component
  const SkeletonCard = () => (
    <div className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-lg animate-pulse">
      <div className="relative w-64 h-64 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
        <svg
          className="w-12 h-12 text-gray-400"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 16 20"
        >
          <path d="M14.066 0H7v5a2 2 0 0 1-2 2H0v11a1.97 1.97 0 0 0 1.934 2h12.132A1.97 1.97 0 0 0 16 18V2a1.97 1.97 0 0 0-1.934-2ZM10.5 6a1.5 1.5 0 1 1 0 2.999A1.5 1.5 0 0 1 10.5 6Zm2.221 10.515a1 1 0 0 1-.858.485h-8a1 1 0 0 1-.9-1.43L5.6 10.039a.978.978 0 0 1 .936-.57 1 1 0 0 1 .9.632l1.181 2.981.541-1a.945.945 0 0 1 .883-.522 1 1 0 0 1 .879.529l1.832 3.438a1 1 0 0 1-.031.988Z" />
          <path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.98 2.98 0 0 0 .13 5H5Z" />
        </svg>
      </div>
      <div className="mt-4 w-48 h-4 bg-gray-700 rounded"></div>
      <div className="mt-2 w-32 h-4 bg-gray-700 rounded"></div>
    </div>
  );

  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta
          property="og:description"
          content={metadata.openGraph.description}
        />
        {metadata.openGraph.images.map((image, index) => (
          <meta key={index} property="og:image" content={image.url} />
        ))}
      </Head>

      <header className="text-gray-400 body-font " role="banner">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <nav
            className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-between"
            role="navigation"
          >
            <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
              Meet Our{" "}
              <span className="underline underline-offset-3 decoration-8 decoration-blue-400 dark:decoration-blue-600">
                Clubs
              </span>
            </h1>
            {isClubAdmin && (
              <button
                onClick={handleAddClubClick}
                className="ml-4 px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300 flex items-center gap-2"
                aria-label="Add new club"
              >
                <img
                  src="https://www.svgrepo.com/show/522237/plus.svg"
                  alt=""
                  className="w-6 h-6"
                  aria-hidden="true"
                />
                Add New Club
              </button>
            )}
          </nav>
        </div>
      </header>

      <section
        className="text-white rounded-md flex items-center justify-center py-2"
        aria-label="Clubs listing"
      >
        <div className="container mx-auto px-4">
          {loading ? (
            // Show skeletons while loading
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {Array(8)
                .fill(0)
                .map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
            </div>
          ) : clubs.length === 0 ? (
            <>
              <div className="text-center justify-center text-xl">
                No Clubs Found
              </div>
              <div className="justify-center flex m-3">
                <div className="container mx-auto p-5 flex flex-col items-center justify-center h-screen gap-5">
                  <Lottie
                    link={
                      "https://lottie.host/ec4c4c69-412b-4932-a2aa-5391bc95bd52/BQVQbCxzNW.json"
                    }
                  />
                  <h2 className="text-gray-500 text-4xl">
                    Oops, Page Not Found
                  </h2>
                </div>
              </div>
            </>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
              role="list"
            >
              {clubs.map((club) => (
                <article
                  key={club._id}
                  className="flex flex-col items-center cursor-pointer mb-4 bg-transparent p-6 rounded-lg border-[1px] border-[hsl(var(--secondary))] shadow-lg hover:bg-[hsl(var(--secondary))] transition-transform transform hover:scale-105"
                  onClick={() => handleCardClick(club)}
                  role="listitem"
                >
                  <div class="absolute right-0 top-0 h-20 w-20 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60   blur-3xl"></div>
                  {isClubAdmin && (
                    <div
                      className="absolute top-3 right-3 rounded-full bg-[] p-2 scale-105 cursor-pointer border-[1px] border-[hsl(var(--secondary))] hover:border-[hsl(var(--primary))] transition duration-300 ease-in-out transform hover:scale-105  "
                      title="Edit Club"
                    >
                      <div class="absolute right-0 top-0 h-24 w-24 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60   blur-3xl"></div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                        fill="currentColor"
                        class="w-4 h-4 text-white"
                      >
                        <path d="M441 58.9L453.1 71c9.4 9.4 9.4 24.6 0 33.9L424 134.1 377.9 88 407 58.9c9.4-9.4 24.6-9.4 33.9 0zM209.8 256.2L344 121.9 390.1 168 255.8 302.2c-2.9 2.9-6.5 5-10.4 6.1l-58.5 16.7 16.7-58.5c1.1-3.9 3.2-7.5 6.1-10.4zM373.1 25L175.8 222.2c-8.7 8.7-15 19.4-18.3 31.1l-28.6 100c-2.4 8.4-.1 17.4 6.1 23.6s15.2 8.5 23.6 6.1l100-28.6c11.8-3.4 22.5-9.7 31.1-18.3L487 138.9c28.1-28.1 28.1-73.7 0-101.8L474.9 25C446.8-3.1 401.2-3.1 373.1 25zM88 64C39.4 64 0 103.4 0 152L0 424c0 48.6 39.4 88 88 88l272 0c48.6 0 88-39.4 88-88l0-112c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 112c0 22.1-17.9 40-40 40L88 464c-22.1 0-40-17.9-40-40l0-272c0-22.1 17.9-40 40-40l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24L88 64z" />
                      </svg>
                    </div>
                  )}
                  <div className="relative w-64 h-64 rounded-full bg-gradient-to-r from-white-400 to-white-500 flex items-center justify-center overflow-hidden shadow-lg scaling hover:bg-[#121f35] hover:text-white hover:shadow-2xl hover:border-[#121f35]">
                    {club.clubLogoUrl ? (
                      <img
                        src={club.clubLogoUrl}
                        alt={`${club.clubName} Logo`}
                        className="w-64 h-64 rounded-full"
                      />
                    ) : (
                      <div>
                        <Avatar
                          className="w-12 h-12 " // Adjust size as needed
                          name={club.clubName} // Use club name for the avatar label
                          // Optionally, you can use initials if desired
                        >
                          <span>no logo</span>
                          <AvatarImage />
                        </Avatar>
                      </div>
                    )}
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-center text-white">
                    {club.clubName}
                  </h2>
                  <p className="text-center text-gray-400">
                    <span className="sr-only">Club Type:</span> {club.clubType}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default MeetOurClubs;
