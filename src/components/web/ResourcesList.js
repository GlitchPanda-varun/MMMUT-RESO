"use client";

import Image from "next/image";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";

const ResourcesList = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const navigateToPage = (page) => {
    setLoading(true);
    router.push(page);
    setLoading(false);
  };

  return (
    <>
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div
          className="bg-orange-300 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-orange-400 transition-colors"
          onClick={() => navigateToPage("/pyqs")}
        >
          <div className="rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/457215/paper-document.svg"
              alt="PYQ"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold">PYQs</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              Previous Year Question Papers
            </h4>
          </div>
        </div>

        <div
          className="bg-blue-300 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-blue-400 transition-colors"
          onClick={() => navigateToPage("/notes")}
        >
          <div className="flex-center p-3 rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/525453/notes.svg"
              alt="Notes"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Notes</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              Get your course notes
            </h4>
          </div>
        </div>
        <div
          className="bg-red-300 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-red-400 transition-colors"
          onClick={() => navigateToPage("/syllabus")}
        >
          <div className="flex-center p-3 rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/335646/syllabus.svg"
              alt="Syllabus"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Syllabus</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              View your syllabus
            </h4>
          </div>
        </div>

        <div
          className="bg-blue-800 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-blue-900 transition-colors"
          onClick={() =>
            navigateToPage(
              "https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
            )
          }
        >
          <div className="flex-center p-3 rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/500378/fire.svg"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white">Samagra App</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              Install Now!!
            </h4>
            <p className="font-extralight pt-2 rounded-md">
              Register yourself here to use full services
            </p>
          </div>
        </div>
      </section>

      {loading && (
        <div className="flex justify-center items-center h-full">
          <ClipLoader size={20} color={"#123abc"} loading={loading} />
        </div>
      )}
    </>
  );
};

export default ResourcesList;
