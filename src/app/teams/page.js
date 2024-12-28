"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cnavbar from "../../components/web/clubscomponents/Cnavbar";
import Footer from "../../components/web/Footer";
// import Lottie from "/components/web/clubscomponents/LottiePlayer";
import { Edit2, LinkedinIcon } from "lucide-react";
import TNavbar from "../../components/web/teamcomponent/TNavbar";
import { InstagramLogoIcon } from "@radix-ui/react-icons";
import { IoLogoFacebook } from "react-icons/io5";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "../../components/ui/avatar";

const Teams = () => {
  const router = useRouter();
  const [data, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isClubAdmin, setIsClubAdmin] = useState(false);

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const cachedData = localStorage.getItem("teamData");
        if (cachedData) {
          setTeams(JSON.parse(cachedData));
        } else {
          const response = await fetch(
            "https://backend.mmmut.xyz/api/student/team"
          );
          const data = await response.json();
          if (data.success) {
            setTeams(data.data);
            localStorage.setItem("teamData", JSON.stringify(data.data));
          } else {
            setTeams([]);
          }
        }
        setIsClubAdmin(localStorage.getItem("isClubAdmin") === "true");
      } catch (error) {
        console.error("Error fetching team:", error);
        setTeams(teamdata.data); // Fallback to local data if API fails
      } finally {
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);

  return (
    <div>
      {/* <Cnavbar /> */}
      <TNavbar />
      <div className="team-container">
        {loading ? (
          <div>Loading...</div>
        ) : (
          data.map((team) => (
            <div key={team._id} className="team-section">
              <h2 className="team-year text-2xl font-bold mb-4 mt-2 items-center w-full flex justify-center">
                {team._id === "2022"
                  ? "Pre Final Year Team"
                  : team._id === "2023"
                  ? "Sophomore Year"
                  : team._id}
              </h2>
              <div className="team-members grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {team.students.map((student) => (
                  <div
                    key={student.urollno}
                    className="flex flex-col items-center cursor-pointer mb-4 bg-transparent p-6 rounded-lg border-[1px] border-[hsl(var(--secondary))] shadow-lg hover:bg-[hsl(var(--secondary))] transition-transform transform hover:scale-105"
                    // onClick={() => router.push(`/edit/${student.urollno}`)}
                  >
                    {isClubAdmin && (
                      <div
                        className="absolute top-3 right-3 rounded-full bg-[] p-2 scale-105 cursor-pointer border-[1px] border-[hsl(var(--secondary))] hover:border-[hsl(var(--primary))] transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[hsl(var(--primary))] "
                        title="Edit Club"
                      >
                        <div class="absolute right-0 top-0 h-24 w-24 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60 blur-3xl"></div>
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
                    <div className="relative w-64 h-64 rounded-full bg-gradient-to-r from-white-400 to-white-500 flex items-center justify-center overflow-hidden shadow-lg scaling">
                      {student.avatar ? (
                        <img
                          src={student.avatar}
                          alt={`${student.name} Logo`}
                          className="w-64 h-64 rounded-full object-cover"
                        />
                      ) : (
                        <div>
                          <Avatar
                            className="w-12 h-12 " // Adjust size as needed
                            name={student.name} // Use student name for the avatar label
                            // Optionally, you can use initials if desired
                          >
                            <span>no logo</span>
                            <AvatarImage />
                          </Avatar>
                        </div>
                      )}
                    </div>
                    <div className="mt-4 flex  items-center text-center gap-2">
                      <h2 className="text-lg font-semibold text-white">
                        {student.name}
                      </h2>
                      <p className="text-center text-gray-400">
                        {"( "}
                        {student.department}
                        {" )"}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-2">
                        {student.social_links?.linkedin && (
                          <a
                            href={student.social_links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                          >
                            <LinkedinIcon className="w-6 h-6 text-white" />
                          </a>
                        )}
                        {student.social_links?.instagram && (
                          <a
                            href={student.social_links.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                          >
                            <InstagramLogoIcon className="w-6 h-6 text-white" />
                          </a>
                        )}
                        {student.social_links?.facebook && (
                          <a
                            href={student.social_links.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                          >
                            <IoLogoFacebook className="w-6 h-6 text-white" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Teams;
