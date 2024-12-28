import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "E-Cell",
    description:
      "About: The Entrepreneurship Cell at MMMUT is a student-organized body aimed at fostering entrepreneurial skills among students. We invite guest lecturers and experts for talks, conduct workshops, and organize various events focused on developing an entrepreneurial spirit and offering practical experience.\n\nEvents and Workshops: The cell addresses the needs of students by hosting guest lectures and workshops to nurture and encourage those involved in entrepreneurship.\n\nNetworking: This helps build a community of students, alumni, teachers, and entrepreneurs to support students in their startup endeavors.\n\nStartup Support: The cell assists students in their startup plans and helps establish their entrepreneurial projects.",
    social_links: {
      facebook: "https://www.facebook.com/ecell.mmmut",
      instagram: "https://www.instagram.com/ecell_mmmut/",
      linkedin: "https://www.linkedin.com/company/ecellmmmut/",
    },
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Cnavbar />

      <div className="pt-24 px-4">
        <h1 className="py-10 text-4xl font-bold text-center">{club.name}</h1>

        <p className="mb-6 text-lg whitespace-pre-wrap">{club.description}</p>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Follow Us:</h2>
          <div className="flex justify-center space-x-4">
            {club.social_links.facebook && (
              <a
                href={club.social_links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                Facebook
              </a>
            )}
            {club.social_links.instagram && (
              <a
                href={club.social_links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                Instagram
              </a>
            )}
            {club.social_links.linkedin && (
              <a
                href={club.social_links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
