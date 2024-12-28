import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "Cultural Synod",
    description:
      "About: The Cultural Synod at MMMUT functions under the Cultural Subcouncil and aims to enhance the arts and culture within the college. This synod includes several clubs and is responsible for large-scale cultural actions.\n\nClubs: These clubs include the Fine Arts Club, Dance Club, Music Club, Drama Club, and Technical Club, all of which play an essential role in shaping the culture of MMMUT.\n\nMajor Events: The synod also conducts the annual cultural fest Abhyudaya and Heats events, which enable students to express and showcase their talents, raising the cultural standards of the institution.\n\nResponsibilities: From a managerial perspective, the Cultural Synod plays a central role in coordinating and organizing cultural activities that showcase arts and technical skills to keep the college vibrant and culturally active.",
    social_links: {
      facebook: "https://www.facebook.com/profile.php?id=100064194872881",
      instagram: "https://www.instagram.com/cultural_synod_mmmut/",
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
