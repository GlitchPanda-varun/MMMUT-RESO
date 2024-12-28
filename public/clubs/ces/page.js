import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "Computer Engineering Society",
    description:
      "About: CES at MMMUT was set up back in 1993 and over the years it has become an active society that helps students polish their skills and personality.\n\nSkill Enhancement: At CES, there are classes in C and C++ and Data Structures/Competitive Programming sessions.\n\nCoding Events: For instance, there is Introduction to Programming Test Series and Game of Codes event to improve coding in the society.\n\nAnnual Tech Event - Ennexus: An innovation wheel hosting events such as The Mystery Machine, Chakravyuh, and Capture the Flag.\n\nCommitment to Excellence: CES aims to promote advancement and superior performance in computer engineering.",
    social_links: {
      facebook: "https://www.facebook.com/cesmmmut",
      instagram: "https://www.instagram.com/cesmmmut/",
      linkedin: "https://www.linkedin.com/company/cesmmmut/posts/?feedView=all",
      website: "https://cesmmmut.netlify.app/",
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
