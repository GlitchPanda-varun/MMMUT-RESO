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
  const [branches] = useState(["CSE", "IT", "ECE"]);
  const [sessions] = useState(["2021-2025", "2023-2027"]);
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
      setLoading(true); // Start loading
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
    setSelectedNote(note);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[black] to-[#3434a8] text-white p-4 pt-12">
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
            className="w-full p-2 border border-gray-700 bg-[#240046] text-white rounded"
          >
            <option value="">Select Branch</option>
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
            className="w-full p-2 border border-gray-700 bg-[#240046] text-white rounded"
          >
            <option value="">Select Session</option>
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

        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col max-h-[88vh] overflow-hidden">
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
                        className="bg-[#240046] border border-[#4B0082] shadow-lg rounded-lg p-4 cursor-pointer hover:bg-[#4B0082]"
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
                    <p className="text-center text-gray-400">
                      No notes available.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col">
          <div className="flex-1 p-4 lg:p-6 relative">
            {selectedNote ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">
                    {selectedNote.unitName} - {selectedNote.notesType}
                  </h2>
                </div>
                <p className="mb-4">
                  Subject: {selectedNote.subject.subjectName} (
                  {selectedNote.subject.subjectCode})
                </p>
                <p className="mb-4">Department: {selectedNote.department}</p>
                <p className="mb-4">Year: {selectedNote.year}</p>
                <div className="relative w-full h-[70vh]">
                  <iframe
                    src={selectedNote.link}
                    className="absolute inset-0 w-full h-full border-0"
                    title={selectedNote.unitName}
                    allow="fullscreen"
                  ></iframe>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-400">
                Select a note to view details.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
