import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "NSS",
    description:
      "About: The National Service Scheme (NSS) at MMMUT aims to involve students in social activities across society. NSS was formed with cultural and societal advancement in mind, providing students a chance to participate in civic projects.\n\nCommunity Service: NSS participates in various programs, including cleaning activities, health awareness campaigns, and educational activities to address social issues and help those in need.\n\nSkill Development: The scheme enables students to acquire practical life skills through volunteer work in various vocational areas.\n\nLeadership Opportunities: NSS helps students gain leadership experience and work in teams, developing their organizational and management skills.\n\nAwareness Programs: The program hosts workshops that educate students on key social issues and promote responsible citizenship.\n\nAnnual Events: NSS organizes various programs and campaigns annually to raise awareness and foster a spirit of commitment to community welfare.",
    social_links: {
      facebook: "https://www.facebook.com/nssmmmut",
      instagram: "https://www.instagram.com/nss_mmmut/",
      linkedin:
        "https://www.linkedin.com/company/nss-mmmut-gkp/posts/?feedView=all",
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
