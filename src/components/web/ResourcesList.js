"use client";

import Image from "next/image";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";
import Lottie from "./clubscomponents/LottiePlayer";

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
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie
              link="https://lottie.host/636e0e6f-3170-4d5d-9620-db3309e6e2a6/fX5wtM2PlS.json"
              // wid="100px"
            />
            {/* <Image
              src="https://www.svgrepo.com/show/457215/paper-document.svg"
              alt="PYQ"
              width={40}
              height={40}
            /> */}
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
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie
              link="https://lottie.host/bed5ae41-19cd-4757-9f62-df99c099f7b1/LELaXvJz7R.json"
              // wid={"50px"}
              // hig={"100px"}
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
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie
              link="https://lottie.host/4132b7c6-8230-41fd-b088-003f55e0f971/sICmg36ufP.json"
              // wid={"50px"}
              // hig={"100px"}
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
          onClick={() => navigateToPage("/clubs")}
        >
          <div className="flex-center p-3 rounded-full border-[1px] border-[#8d7272] bg-white h-[100px] w-[100px] mb-4 shadow-lg">
            <Lottie
              link="https://lottie.host/aca5766e-3188-441d-9e6f-0e564f2413bd/dmyvpAwhhQ.json"
              // wid={"50px"}
              // hig={"100px"}
            />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white">Clubs</h1>
            <h4 class="text-4xl font-extrabold dark:text-white">
              Explore Out!!
            </h4>
            <p className="font-extralight pt-2 rounded-md">
              Grow with Clubs & Societies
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
