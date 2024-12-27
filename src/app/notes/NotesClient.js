"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { RingLoader } from "react-spinners";

// Skeleton Component
const NoteSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-gray-200 dark:bg-gray-700 rounded-xl p-6 h-[200px] space-y-4">
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/3"></div>
      </div>
      <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded mt-4"></div>
    </div>
  </div>
);

export default function NotesClient() {
  const router = useRouter();
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedSession, setSelectedSession] = useState("");
  const [branches] = useState(["CSE", "IT", "ECE", "EE", "CE", "CHE"]);
  const [sessions] = useState([
    "2021-2025",
    "2022-2026",
    "2023-2027",
    "2024-2028",
  ]);
  const [loading, setLoading] = useState(false);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [allNotes, setAllNotes] = useState([]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn || isLoggedIn === "false") {
      router.replace("/auth/Login");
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
        if (data.success) {
          setAllNotes(data.resources);
          const uniqueSubjects = [
            ...new Set(
              data.resources.map(
                (note) =>
                  `${note.subject.subjectName} (${note.subject.subjectCode})`
              )
            ),
          ];
          setSubjects(uniqueSubjects);
          setSelectedSubject("");
          setNotes(data.resources);
        } else {
          console.error("Failed to fetch notes:", data.message);
        }
      } catch (error) {
        console.error("Error fetching notes:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (selectedSubject) {
      const filteredNotes = allNotes.filter(
        (note) =>
          `${note.subject.subjectName} (${note.subject.subjectCode})` ===
          selectedSubject
      );
      setNotes(filteredNotes);
    } else if (allNotes.length > 0) {
      setNotes(allNotes);
    }
  }, [selectedSubject, allNotes]);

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
    <div className="max-w-7xl mx-auto px-4">
      {/* Enhanced Filters Section */}
      <div className="mb-8">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-filter backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
            Filter Notes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Branch Select with Icon */}
            <div className="space-y-2">
              <label
                htmlFor="branch"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  Branch
                </div>
              </label>
              <select
                id="branch"
                value={selectedBranch}
                onChange={(e) => {
                  setSelectedBranch(e.target.value);
                  setSelectedSubject("");
                }}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-medium focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg"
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

            {/* Session Select with Icon */}
            <div className="space-y-2">
              <label
                htmlFor="session"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Session
                </div>
              </label>
              <select
                id="session"
                value={selectedSession}
                onChange={(e) => {
                  setSelectedSession(e.target.value);
                  setSelectedSubject("");
                }}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-medium focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg"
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

            {/* Subject Select with Icon */}
            <div className="space-y-2">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                  Subject
                </div>
              </label>
              <select
                id="subject"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                disabled={
                  !selectedBranch || !selectedSession || subjects.length === 0
                }
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-medium focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">All Subjects</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Content Area */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-filter backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
        {loading ? (
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <NoteSkeleton key={i} />
              ))}
            </div>
          </div>
        ) : selectedNote ? (
          <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                  {selectedNote.unitName}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {selectedNote.subject.subjectName} (
                  {selectedNote.subject.subjectCode})
                </p>
              </div>
              <button
                onClick={() => setSelectedNote(null)}
                className="flex items-center px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to List
              </button>
            </div>
            <div className="h-[700px] rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900 shadow-inner">
              <iframe
                src={selectedNote.embedLink}
                className="w-full h-full border-0"
                title={selectedNote.unitName}
                allow="fullscreen"
                sandbox="allow-scripts allow-same-origin"
                scrolling="yes"
              ></iframe>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.length > 0 ? (
                notes.map((note) => (
                  <div
                    key={note._id}
                    onClick={() => handleViewNote(note)}
                    className="group bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                        {note.unitName}
                      </h3>
                      <span className="px-2 py-1 text-xs font-medium text-blue-600 bg-blue-100 rounded-full dark:text-blue-400 dark:bg-blue-900/30">
                        {note.notesType}
                      </span>
                    </div>
                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Subject:</span>{" "}
                        {note.subject.subjectName} ({note.subject.subjectCode})
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Department:</span>{" "}
                        {note.department}
                      </p>
                    </div>
                    <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white rounded-lg font-medium transform group-hover:scale-[1.02] transition-all duration-200 flex items-center justify-center">
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      View Notes
                    </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="max-w-md mx-auto bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-8">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                      {selectedBranch && selectedSession
                        ? "No notes available for selected filters"
                        : "Select branch and session to view notes"}
                    </h3>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                      Download Samagra App
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 ml-2 animate-bounce"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
