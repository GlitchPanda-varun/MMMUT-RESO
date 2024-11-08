"use client";
import Image from "next/image";
import Link from "next/link";

export default function JobCard({ data }) {
  const timestamp = data.datePosted;
  const date = new Date(timestamp);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const day = date.getDate();
  const monthIndex = date.getMonth();
  const year = date.getFullYear();

  const formattedDate = `${day} ${months[monthIndex]} ${year}`;
  return (
    <div
      key={data?._id}
      className="bg-transparent border-[1px] text-white rounded-2xl transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#121f35] "
    >
      <div class="absolute right-0 top-0 h-24 w-24 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60   blur-3xl"></div>
      <div className="flex gap-2 items-center p-6">
        <img
          height={100}
          width={100}
          src={data?.logo}
          className="rounded-full bg-white h-10 w-10"
        />
        <div className="flex justify-center items-start flex-col">
          <h1 className="text-2xl font-bold">{data?.companyName}</h1>
          <span className="text-xs bg-blue-700 p-1 my-1 px-4 rounded-full">
            {data?.serviceType}
          </span>
        </div>
      </div>
      <div className="flex flex-col lg:gap-6 md:gap-4 gap-2 px-6">
        <p className="text-xl italic">{data?.role}</p>
        <p>
          {data?.workType} | {data?.period}
        </p>
        <p>💲{data?.stipend}</p>
        <div className="flex gap-2 flex-wrap items-center justify-start">
          <span>Batch: </span>
          {data?.batch.map(function (batch, index) {
            return (
              <span
                key={index}
                className="text-blue-700 border-blue-700 border text-xs p-1 my-1 px-4 rounded-full"
              >
                {batch}
              </span>
            );
          })}
        </div>
      </div>
      <div className="flex justify-between items-center p-6">
        <span className="text-xs text-gray-500">Posted on {formattedDate}</span>
        <Link
          className="bg-blue-700 text-sm p-2 px-5 rounded-full"
          href={data.detailsLink}
        >
          Details
        </Link>
      </div>
    </div>
  );
}
