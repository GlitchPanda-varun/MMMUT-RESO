import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "IEEE-SB MMMUT",
    description:
      "About: The student body of MMMUT working under the Institute of electrical and Electronics Engineers is known as the IEEE-SB MMMUT. We are a nonprofit organization that is run and managed by students with a noble aim of advancing technical development and accomplishment for the benefit of society, as well as helping members find interest, learn new traits, and connect with individuals.\n\nCommunity and Growth: We provide students a friendly environment that they may use to increase their prospects, social circle, and technical skills.\n\nInnovation and Impact: There are many reasons for which I take credit for this chapter, more so because of our chapter’s ability to make people all over the world change their way of life for the better.\n\nDevelopment of abilities: The students of IEEE-SB MMMUT have many opportunities to improve and demonstrate their research and skills on the highest level.",
    social_links: {
      facebook: "https://www.facebook.com/IEEEMMMUT",
      instagram: "https://www.instagram.com/ieee_sb_mmmut/",
      linkedin:
        "https://www.linkedin.com/company/ieee-sb-mmmut/posts/?feedView=all",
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
