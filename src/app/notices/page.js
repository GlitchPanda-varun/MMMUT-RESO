"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { RingLoader } from "react-spinners"; // Import the RingLoader

const Notices = () => {
  const router = useRouter();
  const [currentNotice, setCurrentNotice] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [notices, setNotices] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const noticesPerPage = 6;
  const [loading, setLoading] = useState(true); // Loading state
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
      console.log(userId);
      try {
        setLoading(true); // Start loading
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
        setLoading(false); // End loading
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

  const indexOfLastNotice = currentPage * noticesPerPage;
  const indexOfFirstNotice = indexOfLastNotice - noticesPerPage;
  const currentNotices = notices.slice(indexOfFirstNotice, indexOfLastNotice);

  return (
    <>
      <div className="flex flex-col min-h-screen py-6  text-white p-4 pt-12">
        <h1 className="text-4xl font-bold text-center mb-8 mt-2 animate-fadeIn">
          Notices
        </h1>

        <div className="flex flex-col lg:flex-row flex-1 gap-4">
          {/* Left Side: Notice List */}
          <div className="flex-1 border border-gray-800 rounded-lg bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10 flex flex-col max-h-[88vh] overflow-hidden shadow-xl">
            <div className="p-4 flex-1 overflow-auto transition-opacity duration-300 ease-in-out ">
              {currentNotices.length > 0 ? (
                currentNotices.map((notice) => (
                  <div
                    key={notice._id}
                    className=" border-gray-700 shadow-lg p-6 mb-6 cursor-pointer bg-transparent border-[1px] text-white rounded-2xl transition duration-300 ease-in-out transform hover:scale-y-105 hover:bg-[#121f35]"
                    style={{ minHeight: "150px", maxHeight: "180px" }}
                    onClick={() => setCurrentNotice(notice)}
                  >
                    <div class="absolute right-0 top-1 h-20 w-20 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60 blur-3xl"></div>
                    <h2 className="text-lg font-bold mb-2 text-white">
                      {notice.title}
                    </h2>
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {notice.subject}
                    </p>
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {formatDate(notice.createdAt)}{" "}
                      {formatTime(notice.createdAt)}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-400">No notices available.</p>
              )}
            </div>

            {/* Pagination Controls */}

            <div className="flex justify-center mt-4">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="mx-2 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-all duration-200 ease-in-out disabled:opacity-50"
              >
                {/* Arrow Left Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 320 512"
                  className="w-4 h-4"
                  fill="white"
                >
                  <path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z" />
                </svg>
              </button>
              <span className="text-white transition-all duration-200 ease-in-out items-center flex justify-center">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="mx-2 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-all duration-200 ease-in-out disabled:opacity-50"
              >
                {/* Arrow Right Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 320 512"
                  className="w-4 h-4"
                  fill="white"
                >
                  <path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Side: Notice Details and iframe */}
          <div className="flex-1 border border-gray-800 rounded-lg bg-gray-900 flex flex-col shadow-xl">
            <div className="flex-1 p-6 lg:p-8 relative">
              {currentNotice ? (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-white animate-slideInRight">
                      {currentNotice.title} - Details
                    </h2>
                  </div>

                  <div
                    className="bg-gray-800 border border-gray-700 shadow-lg rounded-lg p-6 overflow-y-auto transition-opacity duration-300 ease-in-out"
                    style={{ maxHeight: viewportHeight - 200 }}
                  >
                    <p className="text-gray-300 leading-relaxed">
                      {currentNotice.subject}
                    </p>
                    <p className="text-gray-300 leading-relaxed mt-4">
                      Posted by: {currentNotice.postedBy.name}
                    </p>

                    {/* Displaying notice using iframe */}
                    <iframe
                      src={currentNotice.fileUrl}
                      className="mt-4 w-full h-[400px] lg:h-[600px] border border-gray-500"
                      title={currentNotice.title}
                      frameBorder="0"
                    />
                  </div>
                </>
              ) : (
                <p className="text-center text-gray-400 transition-opacity duration-300 ease-in-out">
                  Select a notice to view its details.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes slideInRight {
          0% {
            transform: translateX(100%);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-in-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-in-out;
        }
      `}</style>
    </>
  );
};

export default Notices;
