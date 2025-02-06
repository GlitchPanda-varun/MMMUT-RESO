"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { RingLoader } from "react-spinners";

const NoticesClient = () => {
  const router = useRouter();
  const [currentNotice, setCurrentNotice] = useState({
    _id: 'default-cgpa',
    title: 'How to Calculate CGPA - Student Guide',
    subject: 'Important Information for All Students',
    postedBy: { name: 'Academic Section' },
    content: `
    Exams and Marks Distribution

    Exams in a Semester:
    - Minor Exams: Minor exams are conducted of 30 Marks.
    - Major Exam: 1 Major exam with a total of 50 marks.
    - Practicals: Practical exams combined with minor account for a total of 50 marks.

    How CGPA is Calculated
    Formula: CGPA = (Sum of Grade Points obtained in all subjects) / (Total Number of Credits)

    Explanation:
    - Each subject is assigned a certain number of credits.
    - Grade Points for each subject are multiplied by the number of credits for that subject.
    - The total of these products is then divided by the total number of credits to get the CGPA.

    Example:
    If you have taken 5 subjects with the following credits and Grade Points:
    Subject 1: 4 credits, 8 GP
    Subject 2: 4 credits, 7 GP
    Subject 3: 3 credits, 9 GP
    Subject 4: 2 credits, 6 GP
    Subject 5: 4 credits, 8 GP

    CGPA calculation would be:
    CGPA = [(4*8) + (4*7) + (3*9) + (2*6) + (4*8)] / (3+4+3+2+4)
    CGPA = (28 + 28 + 27 + 12 + 32) / 16
    CGPA = 128 / 16
    CGPA = 7.68
    `,
    createdAt: new Date().toISOString(),
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [notices, setNotices] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const noticesPerPage = 6;
  const [loading, setLoading] = useState(true);
  const [viewportHeight, setViewportHeight] = useState(0);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn || isLoggedIn === "false") {
      router.replace("/auth/Login");
    }
  }, [router]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setViewportHeight(window.innerHeight);
      const handleResize = () => setViewportHeight(window.innerHeight);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  useEffect(() => {
    const fetchNotices = async () => {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user"));
      const userId = user?._id;
      if (!userId) {
        console.error("No user ID found in local storage.");
        return;
      }
      try {
        setLoading(true);
        const response = await axios.get(
          `https://backend.mmmut.xyz/api/notice/getnotices/${currentPage}/10/${userId}`,
          {
            headers: {
              token: `Bearer ${token}`,
            },
          }
        );
        setNotices(response.data.notices);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error("Error fetching notices:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, [currentPage]);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const formatDate = (dateString) => {
    const options = { day: "2-digit", month: "2-digit", year: "numeric" };
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", options);
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header Section */}
      <div className="bg-white/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700 backdrop-blur-lg sticky top-0 z-10">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
            Academic Notices
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mt-2">
            Stay updated with the latest academic announcements and
            notifications
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Panel - Notice List */}
          <div className="lg:w-2/5">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg transition-all">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Notice Board
                </h2>
              </div>

              <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-[calc(100vh-300px)] overflow-y-auto custom-scrollbar">
                {loading ? (
                  <div className="flex justify-center items-center p-8">
                    <RingLoader color="#6366f1" size={40} />
                  </div>
                ) : notices.length > 0 ? (
                  notices.map((notice) => (
                    <div
                      key={notice._id}
                      onClick={() => setCurrentNotice(notice)}
                      className={`p-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700/50 ${currentNotice?._id === notice._id
                        ? "bg-indigo-50 dark:bg-gray-700/70 border-l-4 border-indigo-500"
                        : ""
                        }`}
                    >
                      <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                        {notice.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                        {notice.subject}
                      </p>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-500 space-x-3">
                        <span className="flex items-center">
                          <svg
                            className="w-3.5 h-3.5 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" />
                          </svg>
                          {formatDate(notice.createdAt)}
                        </span>
                        <span>•</span>
                        <span>{formatTime(notice.createdAt)}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-slate-400">
                    <svg
                      className="w-12 h-12 mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <p className="text-sm">No notices available</p>
                  </div>
                )}
              </div>

              {/* Pagination */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel - Notice Details */}
          <div className="lg:w-3/5">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg h-full transition-all">
              {currentNotice ? (
                <div className="h-full flex flex-col">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {currentNotice.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {currentNotice.subject}
                    </p>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                      </svg>
                      Posted by: {currentNotice.postedBy.name}
                    </div>
                  </div>

                  <div className="flex-1 p-6">
                    {currentNotice._id === 'default-cgpa' ? (
                      <div className="prose dark:prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap font-sans text-sm">
                          {currentNotice.content}
                        </pre>
                      </div>
                    ) : (
                      <iframe
                        src={currentNotice.fileUrl}
                        className="w-full h-[calc(100vh-400px)] rounded-lg border border-gray-200 dark:border-gray-700 transition-all"
                        title={currentNotice.title}
                        loading="lazy"
                      />
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[calc(100vh-300px)] text-slate-400">
                  <svg
                    className="w-16 h-16 mb-4 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                    />
                  </svg>
                  <p className="text-sm">Select a notice to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(243, 244, 246, 0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(156, 163, 175, 0.4);
        }
      `}</style>
    </div>
  );
};

export default NoticesClient;
