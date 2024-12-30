"use client";
import React, { useEffect, useState } from "react";
import { LinkedinIcon } from "lucide-react";
import { InstagramLogoIcon } from "@radix-ui/react-icons";
import { IoLogoFacebook } from "react-icons/io5";
import { Avatar, AvatarImage } from "../../components/ui/avatar";
import TeamSkeleton from "./TeamSkeleton";

export default function TeamsClient() {
  const [data, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isClubAdmin, setIsClubAdmin] = useState(false);

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const cachedData = localStorage.getItem("teamData");
        if (cachedData) {
          setTeams(JSON.parse(cachedData));
          setLoading(false);
        }
        const response = await fetch(
          "https://backend.mmmut.xyz/api/student/team"
        );
        const data = await response.json();
        if (data.success) {
          setTeams(data.data);
          localStorage.setItem("teamData", JSON.stringify(data.data));
        }
        setIsClubAdmin(localStorage.getItem("isClubAdmin") === "true");
      } catch (error) {
        console.error("Error fetching team:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);

  return (
    <div className="space-y-16">
      {loading ? (
        <TeamSkeleton />
      ) : (
        data.map((team) => (
          <section
            key={team._id}
            className="team-section"
            aria-label={`${team._id} Team Members`}
          >
            <div className="relative">
              <h2 className="text-3xl font-bold text-center mb-8 relative">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-violet-500">
                  {team._id === "2022"
                    ? "Pre Final Year Team"
                    : team._id === "2023"
                    ? "Sophomore Year"
                    : team._id}
                </span>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"></div>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.students.map((student) => (
                <article
                  key={student.urollno}
                  className="group relative flex flex-col items-center p-6 rounded-xl bg-background/50 backdrop-blur-sm border border-secondary/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  {/* Profile Image */}
                  <div className="relative w-48 h-48 rounded-full overflow-hidden mb-4 ring-2 ring-offset-2 ring-secondary/50 group-hover:ring-primary/50 transition-all duration-300">
                    {student.avatar ? (
                      <img
                        src={student.avatar}
                        alt={`${student.name}'s profile photo`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <Avatar className="w-full h-full">
                        <AvatarImage alt={student.name} />
                      </Avatar>
                    )}
                  </div>

                  {/* Student Info */}
                  <h3 className="text-xl font-semibold text-center mb-1">
                    {student.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {student.department}
                  </p>

                  {/* Social Links */}
                  <div className="flex items-center gap-4 mt-auto">
                    {student.social_links?.linkedin && (
                      <SocialLink
                        href={student.social_links.linkedin}
                        aria-label="LinkedIn"
                        icon={<LinkedinIcon className="w-5 h-5" />}
                      />
                    )}
                    {student.social_links?.instagram && (
                      <SocialLink
                        href={student.social_links.instagram}
                        aria-label="Instagram"
                        icon={<InstagramLogoIcon className="w-5 h-5" />}
                      />
                    )}
                    {student.social_links?.facebook && (
                      <SocialLink
                        href={student.social_links.facebook}
                        aria-label="Facebook"
                        icon={<IoLogoFacebook className="w-5 h-5" />}
                      />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

const SocialLink = ({ href, icon, "aria-label": ariaLabel }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={ariaLabel}
    className="p-2 rounded-full bg-secondary/10 hover:bg-primary/20 transition-colors duration-200"
  >
    {icon}
  </a>
);
