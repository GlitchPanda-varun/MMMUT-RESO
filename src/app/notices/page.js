"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const noticesPerPage = 10; // Number of notices to fetch per page
  const userId = "66114038afff075343b4251e"; // Replace with dynamic user ID if needed

  const fetchNotices = async (page) => {
    setLoading(true);
    console.log("Fetching notices for page:", page);
    toast.info("Fetching notices...");
    try {
      const token = localStorage.getItem("token"); // Get the token from local storage
      console.log("Token:", token);
      const response = await axios.get(
        `https://backend.mmmut.xyz/api/notice/getnotices/${page}/${noticesPerPage}/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Add the token to the headers
          },
        }
      );
      console.log("Response data:", response.data);
      setNotices(response.data.notices); // Adjust based on your API response structure
      setTotalPages(response.data.totalPages); // Set total pages based on your API response
      toast.success("Notices fetched successfully!");
    } catch (error) {
      console.error("Error fetching notices:", error);
      toast.error("Error fetching notices.");
      if (error.response && error.response.data) {
        // Handle specific error messages from the API
        console.error(error.response.data.message);
      }
    } finally {
      setLoading(false);
      console.log("Loading state set to false");
    }
  };

  useEffect(() => {
    fetchNotices(currentPage);
  }, [currentPage]);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
      console.log("Navigated to next page:", currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      console.log("Navigated to previous page:", currentPage - 1);
    }
  };

  return (
    <div className="container mx-auto my-8">
      <h1 className="text-2xl font-bold mb-4">Notices</h1>
      {loading ? (
        <p>Loading notices...</p>
      ) : (
        <ul className="list-disc pl-5">
          {notices.map((notice) => (
            <li className="py-10 mb-2" key={notice.id}>
              {notice.title} - {notice.date}{" "}
              {/* Adjust based on notice structure */}
            </li>
          ))}
        </ul>
      )}
      <div className="flex justify-between mt-4">
        <button onClick={handlePrevPage} disabled={currentPage === 1}>
          Previous
        </button>
        <button onClick={handleNextPage} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Notices;
