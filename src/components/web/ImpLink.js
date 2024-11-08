"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Lottie from "./clubscomponents/LottiePlayer";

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
          className="bg-[#743d3d] px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-orange-800 transition-colors border-[0px] border-blue-50"
          onClick={() =>
            navigateToPage("http://172.16.1.250:8081/jasperserver/login.html")
          }
        >
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie link="https://lottie.host/67eced01-d83e-4001-959b-40ec7fcb8e34/TMEj5zGNh4.json" />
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
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie link="https://lottie.host/5e707c8e-20ba-4681-8712-a0a3c9551e06/dtcrumDEo1.json" />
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
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie link="https://lottie.host/7a12545b-dfe5-4ed1-a94f-910584472832/XsFL4y48Wd.json" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">Counselling</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              See college ranking and more
            </h4>
          </div>
        </div>
        <div
          className="bg-blue-500 px-4 py-6 flex flex-col min-h-[260px] w-full xl:max-[270px] rounded-[14px] cursor-pointer shadow-lg hover:bg-green-600 transition-colors"
          onClick={() => navigateToPage("/placement")}
        >
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie
              link="https://lottie.host/e58f9b9c-e5f9-41ea-b646-e02a885401b4/af8sADjjBa.json"
              // hig={"80px"}
              // wid={"70px"}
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
