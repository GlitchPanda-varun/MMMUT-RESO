import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";
const Page = () => {
  const club = {
    name: "Day Scholar’s Club",
    description:
      "About: The Day Scholars Club, founded in 1984, is one of the active societies of MMMUT where members can truly feel a sense of belonging as Day Scholars. It is characterized as an entertaining, joyful, and lively place where members focus on having fun and learning from senior members.\n\nCommunity and Support: The club serves as a platform for day scholars to interact with their peers and seniors in similar situations, providing a sense of comfort.\n\nEvents and Activities: The club offers a wide variety of events and activities to make the experience engaging and enjoyable for all members throughout the year.\n\nMagazine - Divyakirti: The club releases its own monthly magazine, Divyakirti, documenting the talents and success stories of members and providing updates and news.",
    social_links: {
      facebook: "https://www.facebook.com/groups/dayscholarsclub",
      instagram: "https://www.instagram.com/day_scholars_club/",
      linkedin: "https://www.linkedin.com/in/day-scholars-club-ba55bb2b0/",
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
