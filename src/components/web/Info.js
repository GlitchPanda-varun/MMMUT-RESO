import React from "react";
import MeetingTypelist from "./ResourcesList";
import ResourcesList from "./ResourcesList";
import ImpLink from "./ImpLink";

const Info = () => {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "full" }).format(
    now
  );

  return (
    <>
      <section className="flex flex-col gap-5 pt-16 text-white">
        {/* Header Section */}
        <div className="h-[303px] w-full rounded-[20px] bg-hero bg-cover">
          <div className="flex h-full flex-col justify-between max-md:px-5 max-md:py-8 lg:p-11">
            <h1 className="mb-4 text-xl font-extrabold text-gray-900 dark:text-white md:text-5xl lg:text-4xl">
              <span className="text-transparent bg-clip-text bg-gradient-to-r gap-2 to-emerald-600 from-sky-400">
                MMMUT RESO
              </span>
              <span className="px-2">
                Your{" "}
                <span class="underline underline-offset-3 decoration-8 decoration-blue-400 dark:decoration-blue-600">
                  Academic Companion
                </span>
              </span>
            </h1>
            <p className="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400">
              Find all your study materials in one place.
            </p>
            <div className="flex flex-col py-1 gap-25">
              <h1 className="text-4xl font-extrabold lg:text-7xl">{time}</h1>
              <p className="text-lg font-medium text-sky-1 lg:text-2xl">
                {date}
              </p>
            </div>
          </div>
        </div>

        <h1 class="flex items-center text-5xl font-extrabold dark:text-white">
          Available
          <span class="bg-blue-100 text-blue-800 text-2xl font-semibold me-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 ms-2">
            RESOURCES
          </span>
        </h1>
        <ResourcesList></ResourcesList>
        <ImpLink></ImpLink>
      </section>
    </>
  );
};

export default Info;
