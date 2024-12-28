import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "Drone & IoT Club",
    description:
      "About: The Drone & IoT Club is where innovation takes flight at MMMUT! Our club aims to familiarize students with emerging trends in drone technology and IoT systems and their implementation.\n\nInnovation in Action: We focus on the practical aspects of creating and manufacturing drones and the possibilities of implementing IoT devices for smart solutions.\n\nWorkshops & Training: Members benefit from organized training sessions, workshops, and hands-on lessons in coding, electronics, and flight.\n\nCompetitions & Challenges: The club participates in various events where members present their projects, showcasing them at regional and national competitions.\n\nCollaborative Projects: Members actively collaborate on projects that focus on the integration and application of drones and IoT technology.",
    social_links: {
      linkedin:
        "https://www.linkedin.com/company/drone-iot-club-mmmut/posts/?feedView=all",
      instagram: "https://www.instagram.com/drone_iot_club.mmmut/",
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
