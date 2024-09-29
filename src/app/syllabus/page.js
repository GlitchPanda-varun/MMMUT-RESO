"use client";
import React, { useState, useEffect } from "react";
import RingLoader from "react-spinners/RingLoader";
import { useRouter } from "next/navigation";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SyllabusSection() {
  const router = useRouter();
  const [syllabusData, setSyllabusData] = useState([]);
  const [selectedSession, setSelectedSession] = useState("");
  const [selectedSyllabus, setSelectedSyllabus] = useState(null);
  const [loading, setLoading] = useState(false);

  const sessions = ["2024-2028", "2023-2027", "2022-2026", "2021-2025"];

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn || isLoggedIn === "false") {
      router.replace("/auth/Login");
    }
  }, [router]);

  const handleSessionChange = async (e) => {
    setSelectedSession(e.target.value);
    const userString = localStorage.getItem("user");
    if (userString) {
      const user = JSON.parse(userString);
      setLoading(true);
      try {
        const response = await axios.post(
          `https://backend.mmmut.xyz/api/resources/get-resources/syllabus/${user._id}`,
          { session: e.target.value },
          {
            headers: {
              "Content-Type": "application/json",
              token: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setSyllabusData(response.data.resources);
      } catch (error) {
        console.error("Error fetching syllabus:", error);
      } finally {
        setLoading(false);
      }
    } else {
      toast.error("Session expired. Please login again.");
      console.error("User data not found.");
    }
  };

  const handleViewSyllabus = (note) => {
    const driveLink = note.link;
    const isGoogleDrive = driveLink.includes("drive.google.com");
    let embedLink = "";

    if (isGoogleDrive) {
      const fileId = driveLink.match(/[-\w]{25,}/);
      if (fileId) {
        embedLink = `https://drive.google.com/file/d/${fileId[0]}/preview`;
      }
    }

    if (embedLink) {
      setSelectedSyllabus({ ...note, embedLink });
    } else {
      setSelectedSyllabus(note);
    }
  };

  return (
    <div className="flex flex-col min-h-screen py-6 bg-gradient-to-b from-[black] to-[#3434a8] text-white p-4 pt-12">
      <ToastContainer />
      <h1 className="text-3xl font-bold text-center mb-8">Syllabus</h1>

      <div className="flex flex-col lg:flex-row flex-1 gap-4">
        <div className="flex-1 border border-gray-900 rounded-lg bg-gray-900 flex flex-col max-h-[88vh] overflow-hidden">
          <div className="p-4 flex-1 overflow-auto">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-bold">All Syllabus</h2>
              <select
                value={selectedSession}
                onChange={handleSessionChange}
                className="p-2 border border-gray-900 bg-gray-800 text-white rounded-md"
              >
                <option value="" disabled>
                  Select Session
                </option>
                {sessions.map((session) => (
                  <option key={session} value={session}>
                    {session}
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-full">
                <RingLoader color="#3498db" loading={loading} size={60} />
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {syllabusData.length > 0 ? (
                  syllabusData.map((resource) => (
                    <div
                      key={resource._id}
                      className="bg-gray-900 border border-gray-800 shadow-lg rounded-lg p-4 cursor-pointer hover:bg-gray-800"
                      onClick={() => handleViewSyllabus(resource)}
                    >
                      <h2 className="text-lg font-bold mb-2 text-white">
                        {resource.department}
                      </h2>
                      <p className="text-sm mb-1 text-white">
                        <span className="font-semibold">Session:</span>{" "}
                        {resource.session}
                      </p>
                      <p className="text-sm mb-1 text-white">
                        <span className="font-semibold">Year:</span>{" "}
                        {resource.year}
                      </p>
                      <button className="mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-400">
                        View Syllabus
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="container mx-auto p-4">
                    <div className="flex justify-center mt-4">
                      <h3 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-2xl dark:text-white">
                        This content may be available on our App!!
                      </h3>
                    </div>
                    <div className="flex justify-center mt-6">
                      <a
                        href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105"
                      >
                        Download Samagra App
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 border border-gray-900 rounded-lg bg-gray-900 flex flex-col">
          <div className="flex-1 p-4 lg:p-6 relative">
            {selectedSyllabus ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">
                    {selectedSyllabus.department} - Syllabus {selectedSession}
                  </h2>
                </div>
                <div className="relative w-full h-[70vh]">
                  <iframe
                    src={selectedSyllabus.embedLink}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="fullscreen"
                    sandbox="allow-scripts allow-same-origin"
                    scrolling="yes"
                  ></iframe>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-400">
                Select a syllabus to view details.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
