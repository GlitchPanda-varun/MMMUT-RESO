"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ImpLink = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const navigateToPage = (page) => {
    setLoading(true);
    router.push(page);
    setLoading(false);
  };
  return (
    <>
      <h1 class="mb-4 text-4xl pt-2 font-extrabold leading-none tracking-tight flex justify-center text-gray-900 md:text-5xl lg:text-6xl dark:text-white gap-2">
        Important <span class="text-blue-600 dark:text-blue-500">Links</span>
      </h1>
      <p class="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400">
        Navigate to the important links for semester registration,examination
        results and more.
      </p>
      {/* card section starts */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div
          className="bg-green-300 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-orange-800 transition-colors border-[0px] border-blue-50"
          onClick={() =>
            navigateToPage("http://172.16.1.250:8081/jasperserver/login.html")
          }
        >
          <div className="rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/507439/user-check.svg"
              alt="Results"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Results</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              See your semester exam result.
            </h4>
          </div>
        </div>

        <div
          className="bg-red-300 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-blue-400 transition-colors"
          onClick={() => navigateToPage("/user/Profile")}
        >
          <div className="flex-center p-3 rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/515638/company-portal.svg"
              alt="Profile"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Profile</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              View your profile
            </h4>
          </div>
        </div>
        <div
          className="bg-orange-300 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-red-600 transition-colors"
          onClick={() => navigateToPage("/cutoff")}
        >
          <div className="flex-center p-3 rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/350565/list-order.svg"
              alt="Counselling"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Counselling</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              See college ranking and more
            </h4>
          </div>
        </div>
        <div
          className="bg-blue-500 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-red-500 transition-colors"
          onClick={() => navigateToPage("/placement/stats")}
        >
          <div className="flex-center p-3 rounded-[10px] mb-4">
            <Image
              src="https://www.svgrepo.com/show/350565/list-order.svg"
              alt="Counselling"
              width={40}
              height={40}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Placements Stat</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              See college placements stats
            </h4>
          </div>
        </div>
      </section>
    </>
  );
};

export default ImpLink;
