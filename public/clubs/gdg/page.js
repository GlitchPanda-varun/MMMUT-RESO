import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "Google Developers Group",
    description:
      "About: GDG MMMUT is a group of enthusiastic and active students from the Google Developer Group in the Madan Mohan Malaviya University of Technology. Its purpose is to empower its members to learn and develop technological skills. I founded this student club at MMMUT, a technical University in India, and it is for the students who are willing to make their careers as developers, tech enthusiasts, innovators.\n\nKey Highlights of GDG MMMUT:\n\nTech Enthusiast Community: GDG MMMUT is among the few universities with active students interested in technology affairs. It is an effective platform for those who are interested to discover the new trends in IT sphere and develop new projects together.\n\nLearning and Skill Enhancement: The club hosts weekly workshops, seminars and ‘Coding Dojo’ type of sessions where members learn web development, mobile app development, machine learning, artificial intelligence etc hands on in a blinkered setting.\n\nIndustry Connect: GDG MMMUT members are capable of interacting with fellow industry professionals to gain contacts and exposure to the real business world challenges as well the solutions.\n\nHackathons and Competitions: It has hackathons and coding competitions designed to foster creative thinking and problem-solving skills in the club. These events create an opportunity for members to present talent to a global audience in a competition.\n\nGoogle Developer Resources: Being a recognized Google Developer Student Club, GDG MMMUT has access to learning materials, credit on cloud, and a possibility to work on Google-related projects.\n\nOpen Source Contributions: In particular, members are urged to make pull requests to various open-source projects and improve existing codebases and the lives of fellow developers.\n\nCommunity Outreach: In addition to stressing the use of technology for social benefit, GDG MMMUT places a strong emphasis on outreach and community service initiatives in addition to technical training.",
    social_links: {
      facebook: "https://www.facebook.com/gdscmmmut",
      instagram: "https://www.instagram.com/gdgmmmut/",
      linkedin: "https://www.linkedin.com/company/dscmmmut/posts/?feedView=all",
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
