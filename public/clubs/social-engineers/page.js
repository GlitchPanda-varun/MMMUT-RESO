import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "Social Engineer’s Board",
    description:
      "About: The Social Engineers Board of MMMUT is an academic society responsible for training and assisting new students, especially freshmen, in achieving their academic and career objectives. The board plays a central role in determining students' futures through various activities and events.\n\nDhrishyaa: The annual Inter-Board Techno-Cultural Fest ‘Technofest’ focuses on educating the future, with ‘Dhrishyaa’ specifically aimed at freshmen. This event offers information, experience, and assistance to guide students in making the right choices for their futures.\n\nMentorship Programs: The board organizes mentorship programs where experienced students and graduates help newcomers.\n\nWorkshops & Seminars: The board holds educational sessions on matters related to students’ careers, skills, and character, ensuring students' success in their future endeavors.\n\nCommunity Support: The Social Engineers Board creates a supportive environment where students can obtain information, share experiences, and foster relationships necessary for future job markets.",
    social_links: {
      facebook: "https://www.facebook.com/seb.mmmut",
      instagram: "https://www.instagram.com/thesocialengineersboard/",
      linkedin:
        "https://www.linkedin.com/company/the-social-engineers-board-mmmut/",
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
