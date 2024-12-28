import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";
import clubsData from "../../../src/data/clubs.json";

const Page = () => {
  const club = {
    name: "SAE Collegiate Club",
    description:
      "At SAE Collegiate Club MMMUT Chapter, we have four thriving subdivisions, each specializing in unique aspects of engineering excellence:\n\nBAJA: The BAJA team of our college is perceived as a team which designs and fabricates off-road vehicles for participation in national as well as international SAE BAJA competitions. These are tough and innovative companies: they live by the challenge of engineering.\n\nSUPRA: The SUPRA division mainly deals with the creation, construction and competition of formula-style cars in the SAE SUPRA competitions. We are committed to growing the breed of engineers and the love for motorsport.\n\nAeromodelling: There are aeromodelling kit lovers in our club who assemble and construct aeroplane models. We engage in such challenges as SAE Aerothon where we redefine design and development of aerospace engineering and aviation.\n\nDisco: Our Disco (Digital Sub Council) team does not have any hurdles which they turn around using new solutions. We accept any engineering type and give our members a chance to find something new and to conquer technical problems.\n\nOur biggest annual event is a technical festival namely ‘TECHSRIJAN’. The festival is one of the biggest technical festivals in the eastern part of Uttar Pradesh drawing participation from students across the region. It’s a technology feast, an innovation mall, the place where we can demonstrate our ability to engineer the future.",
    social_links: {
      facebook: "https://www.facebook.com/sae.mmmut",
      instagram: "https://www.instagram.com/sae_collegiate_club_mmmut/",
      linkedin:
        "https://www.linkedin.com/in/sae-collegiate-club-mmmut-chapter-66239a207/",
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
