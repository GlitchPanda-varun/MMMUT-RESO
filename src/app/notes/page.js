"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { RingLoader } from "react-spinners";

export default function NotesSection({
  initialNotes,
  initialBranch,
  initialSession,
}) {
  const router = useRouter();
  const [notes, setNotes] = useState(initialNotes || []);
  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(initialBranch || "");
  const [selectedSession, setSelectedSession] = useState(initialSession || "");
  const [branches] = useState(["CSE", "IT", "ECE", "EE", "CE", "CHE"]);
  const [sessions] = useState(["2021-2025", "2022-2026", "2023-2027"]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn || isLoggedIn === "false") {
      router.push("/auth/Login");
    }
  }, [router]);

  useEffect(() => {
    if (selectedBranch && selectedSession) {
      fetchNotes();
    }
  }, [selectedBranch, selectedSession]);

  const fetchNotes = async () => {
    const userString = localStorage.getItem("user");
    if (userString) {
      const user = JSON.parse(userString);
      console.log("Fetching notes for user:", user);
      setLoading(true);
      try {
        const response = await fetch(
          `https://backend.mmmut.xyz/api/resources/get-resources/notes/${user._id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              token: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({
              branch: selectedBranch.toUpperCase(),
              session: selectedSession,
              type: "NOTES",
            }),
          }
        );

        const data = await response.json();
        console.log("Fetched data:", data);
        if (data.success) {
          setNotes(data.resources);
        } else {
          console.error("Failed to fetch notes:", data.message);
        }
      } catch (error) {
        console.error("Error fetching notes:", error);
      } finally {
        setLoading(false);
      }
    } else {
      console.error("User data not found in localStorage.");
    }
  };

  const handleViewNote = (note) => {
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
      setSelectedNote({ ...note, embedLink });
    } else {
      setSelectedNote(note);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[black] to-gray-900 text-white p-4 pt-12">
      <h1 className="text-3xl font-bold text-center mb-8">Notes</h1>
      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        <div className="flex-1">
          <label htmlFor="branch" className="block text-lg font-bold mb-2">
            Branch
          </label>
          <select
            id="branch"
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full p-2 border border-gray-700 bg-gray-900 text-white rounded"
          >
            <option value="" disabled>
              Select Branch
            </option>
            {branches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label htmlFor="session" className="block text-lg font-bold mb-2">
            Session
          </label>
          <select
            id="session"
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
            className="w-full p-2 border border-gray-700 bg-gray-900 text-white rounded"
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
      </div>
      <div className="flex flex-col lg:flex-row flex-1 gap-4">
        {/* Filters Section */}

        <div className="flex-1 border border-gray-700 rounded-lg bg-gray-900 flex flex-col max-h-[88vh] overflow-hidden">
          <div className="p-4 flex-1 overflow-auto">
            {loading ? (
              <div className="flex justify-center items-center h-full">
                <RingLoader color="#ffffff" />
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-xl font-bold">All Notes</h2>
                </div>

                <div className="flex flex-col gap-4">
                  {notes.length > 0 ? (
                    notes.map((note) => (
                      <div
                        key={note._id}
                        className="bg-gray-900 border border-gray-800 shadow-lg rounded-lg p-4 cursor-pointer hover:bg-gray-800"
                        onClick={() => handleViewNote(note)}
                      >
                        <h2 className="text-lg font-bold mb-2 text-white">
                          {note.unitName} ({note.notesType})
                        </h2>
                        <p className="text-sm mb-1 text-white">
                          Subject: {note.subject.subjectName} (
                          {note.subject.subjectCode})
                        </p>
                        <p className="text-sm text-white">
                          Department: {note.department}
                        </p>
                        <p className="text-sm text-white">
                          Year: {note.year} | Session: {note.session}
                        </p>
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
              </>
            )}
          </div>
        </div>

        <div className="flex-1 border border-gray-700 rounded-lg bg-gray-900 flex flex-col">
          <div className="relative w-full h-[70vh] md:h-[80vh]">
            {selectedNote?.embedLink ? (
              <div className="relative w-full h-full">
                {/* Responsive Iframe */}
                <iframe
                  src={selectedNote.embedLink}
                  className="absolute inset-0 w-full h-full border-0"
                  title={selectedNote.unitName}
                  allow="fullscreen"
                  sandbox="allow-scripts allow-same-origin"
                  scrolling="yes"
                ></iframe>
                {/* You can remove or modify this overlay */}
                <div className="absolute inset-0 w-full h-full pointer-events-none"></div>
              </div>
            ) : (
              <p className="text-center text-gray-400">
                Cannot preview this file.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
