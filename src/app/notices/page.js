"use client";
import React, { useState, useEffect } from "react";

// Sample notices data
const noticesData = [
  { id: 1, title: "Notice 1", content: "Details about Notice 1" },
  { id: 2, title: "Notice 2", content: "Details about Notice 2" },
  { id: 3, title: "Notice 3", content: "Details about Notice 3" },
  { id: 4, title: "Notice 4", content: "Details about Notice 4" },
  { id: 5, title: "Notice 5", content: "Details about Notice 5" },
  { id: 6, title: "Notice 6", content: "Details about Notice 6" },
  { id: 7, title: "Notice 7", content: "Details about Notice 7" },
  { id: 8, title: "Notice 8", content: "Details about Notice 8" },
  { id: 9, title: "Notice 9", content: "Details about Notice 9" },
  { id: 10, title: "Notice 10", content: "Details about Notice 10" },
  { id: 11, title: "Notice 11", content: "Details about Notice 11" },
  { id: 12, title: "Notice 12", content: "Details about Notice 12" },
];

const Notices = () => {
  const [currentNotice, setCurrentNotice] = useState(null); // Stores the selected notice
  const [currentPage, setCurrentPage] = useState(1); // Stores the current page
  const noticesPerPage = 6; // Number of notices per page

  // Pagination height adjustment
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Calculate the current notices to display based on the current page
  const indexOfLastNotice = currentPage * noticesPerPage;
  const indexOfFirstNotice = indexOfLastNotice - noticesPerPage;
  const currentNotices = noticesData.slice(indexOfFirstNotice, indexOfLastNotice);

  // Calculate total pages
  const totalPages = Math.ceil(noticesData.length / noticesPerPage);

  // Handle page change
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return; // Prevent invalid page numbers
    setCurrentPage(page);
  };

  return (
    <div className="flex flex-col min-h-screen py-6 bg-gradient-to-b from-black to-[#3434a8] text-white p-4 pt-12">
      <h1 className="text-3xl font-bold text-center mb-8">Notices</h1>

      <div className="flex flex-col lg:flex-row flex-1 gap-4">
        {/* Left side: Static 6 Notices List */}
        <div className="flex-1 border border-gray-900 rounded-lg bg-gray-900 flex flex-col max-h-[88vh] overflow-hidden">
          <div className="p-4 flex-1 overflow-auto">
            {currentNotices.length > 0 ? (
              currentNotices.map((notice) => (
                <div
                  key={notice.id}
                  className="bg-gray-800 border border-gray-700 shadow-lg rounded-lg p-6 mb-6 cursor-pointer hover:bg-gray-700 transition-all duration-200"
                  style={{ minHeight: "150px", maxHeight: "180px" }} // Setting consistent height
                  onClick={() => setCurrentNotice(notice)}
                >
                  <h2 className="text-lg font-bold mb-2 text-white">
                    {notice.title}
                  </h2>
                  <p className="text-sm text-gray-300 line-clamp-2">
                    {notice.content}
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
              className="mx-2 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-white">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="mx-2 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

        {/* Right side: Notice Details */}
        <div className="flex-1 border border-gray-900 rounded-lg bg-gray-900 flex flex-col">
          <div className="flex-1 p-6 lg:p-8 relative">
            {currentNotice ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">
                    {currentNotice.title} - Details
                  </h2>
                </div>
                {/* Scrollable content for notice details */}
                <div
                  className="bg-gray-800 border border-gray-700 shadow-lg rounded-lg p-6 overflow-y-auto"
                  style={{ maxHeight: viewportHeight - 200 }} // Set max height for the notice content container
                >
                  <p className="text-gray-300 leading-relaxed">
                    {currentNotice.content}
                  </p>
                  {/* Placeholder content for demonstration */}
                  <p className="text-gray-300 leading-relaxed mt-4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed non risus. Suspendisse lectus tortor, dignissim sit
                    amet, adipiscing nec, ultricies sed, dolor...
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed non risus. Suspendisse lectus tortor, dignissim sit
                    amet, adipiscing nec, ultricies sed, dolor...
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed non risus. Suspendisse lectus tortor, dignissim sit
                    amet, adipiscing nec, ultricies sed, dolor...
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed non risus. Suspendisse lectus tortor, dignissim sit
                    amet, adipiscing nec, ultricies sed, dolor...
                  </p>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-400">
                Select a notice to view its details.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notices;
