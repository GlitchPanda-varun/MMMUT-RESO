import Cnavbar from '@/components/web/clubscomponents/Cnavbar';
import React from 'react';
import clubsData from '@/data/clubs.json';
const Page = () => {
  const club = {
    name: "The Editorial Board",
    description: "About: The MMMUT Editorial Board is the official college board and focuses on improving the student's life based on various programs. Besides, it also publishes its own magazine, Malvika, and takes part in the planning and promotion of events and an active, inventive atmosphere in the college.\n\nMalvika Magazine: The board also issues Malvika which is a blend of articles, tales, and interviews highlighting the achievement and interest of the MMMUT members.\n\nTiresia: The MMMUT community’s most recent events, accomplishments, and stories are included in the monthly newsletter.\n\nEvent Planning: The board is organizing a number of activities in and around the campuses like lectures and debates.\n\nNotable Interviews: What may be surprising for many people, the board interviews such famous personalities as, for example, Anna Hazare to hear their unique opinions and visions.\n\nCommunity Engagement: The Editorial Board also enhances the interactions among people on the campuses by organizing various activities.",
    email: "literaryedb@mmmut.ac.in",
    social_links: {
      facebook: "https://m.facebook.com/edboard.mmmut/",
      instagram: "https://www.instagram.com/the_editorial_board/"
    }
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
              <a href={club.social_links.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                Facebook
              </a>
            )}
            {club.social_links.instagram && (
              <a href={club.social_links.instagram} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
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
  );
};

export default Page;
