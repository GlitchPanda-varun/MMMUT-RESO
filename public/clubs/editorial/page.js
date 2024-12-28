import Cnavbar from "../../../src/components/web/clubscomponents/Cnavbar";
import React from "react";

const Page = () => {
  const club = {
    name: "editorial",
    description:
      "About: The MMMUT Editorial Board is the official college board and focuses on improving the student's life based on various programs. Besides, it also publishes its own magazine, Malvika, and takes part in the planning and promotion of events and an active, inventive atmosphere in the college.\n\nMalvika Magazine: The board also issues Malvika which is a blend of articles, tales, and interviews highlighting the achievement and interest of the MMMUT members.\n\nTiresia: The MMMUT community’s most recent events, accomplishments, and stories are included in the monthly newsletter.\n\nEvent Planning: The board is organizing a number of activities in and around the campuses like lectures and debates.\n\nNotable Interviews: What may be surprising for many people, the board interviews such famous personalities as, for example, Anna Hazare to hear their unique opinions and visions.\n\nCommunity Engagement: The Editorial Board also enhances the interactions among people on the campuses by organizing various activities.",
    email: "literaryedb@mmmut.ac.in",
    image:
      "https://firebasestorage.googleapis.com/v0/b/mmmut-reso.appspot.com/o/dependencies%2Fclubs%2Feditorial.jpg?alt=media&token=ca05d018-f679-4a59-b8b8-45c2d7f8ef24",
    social_links: {
      facebook: "https://m.facebook.com/edboard.mmmut/",
      instagram: "https://www.instagram.com/the_editorial_board/",
    },
  };

  return (
    <>
      <Cnavbar image={club.image} name={club.name} />

      <div className="bg-gray-900 text-white min-h-screen">
        <div className=" px-4">
          <h1 className=" text-4xl font-bold text-center"></h1>
          <h1 class="py-3 mb-4 text-4xl font-extrabold justify-center text-center flex leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
            <span class="underline underline-offset-3 decoration-8 decoration-blue-400 dark:decoration-blue-600">
              The Editorial Board
            </span>
          </h1>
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

          <div className="mt-6">
            <h2 className="text-2xl font-semibold">Contact Us:</h2>
            <p className="text-lg">{club.email}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
