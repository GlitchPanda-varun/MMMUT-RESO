import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "NCC",
    description:
      "About: Students at MMMUT often participate in the National Cadet Corps (NCC) program, which develops their discipline, leadership, and patriotic abilities. The program is designed to mold students into responsible and strong individuals through engaging activities.\n\nActivities: We provide drill practice, adventure camps, shooting, and trekking to promote effective teamwork, physical fitness, and a strong sense of duty.\n\nLeadership and Citizenship: Our goal is to transform students into better leaders and citizens, encouraging them to perform their expected social roles within society and the nation.",
    social_links: {
      facebook: null,
      instagram: null,
      website: null,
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
            {club.social_links.website && (
              <a
                href={club.social_links.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                Website
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
