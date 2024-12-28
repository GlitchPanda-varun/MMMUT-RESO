import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "Robotics Club",
    description:
      "About: The Robotics Club at MMMUT is an organization through which students can gain practical experience in integration engineering. Once they join the club, members engage in practical and theoretical projects in robotics. Over the years, we have reached many students through workshops, contests, and tutorials to encourage their interest in robotics.\n\nHands-On Experience: The club allows students to apply their conceptual knowledge practically by offering projects they work on within the club.\n\nWorkshops and Contests: We hold various competitions and seminars to nurture perceptions and developments related to robotics.\n\nContinued Engagement: Our focus on active participation helps students gain a deeper interest and a set of skills in robotics.",
    social_links: {
      facebook: "https://www.facebook.com/roboticsclub.mmmut",
      instagram: "https://www.instagram.com/robotics_club_mmmut/",
      linkedin:
        "https://www.linkedin.com/company/robotics-club-mmmut-gorakhpur/posts/?feedView=all",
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
