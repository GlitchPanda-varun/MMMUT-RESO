"use client";
import Footer from "@/components/web/Footer";
import React, { useState } from "react";
import { RingLoader } from "react-spinners";

const Page = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
    branch: "",
    session: "",
    course: "",
    image: null, // New state for image
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] }); // Update image state
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(""); // Clear previous messages

    // Create FormData object for file upload
    const formDataToSend = new FormData();
    for (const key in formData) {
      formDataToSend.append(key, formData[key]);
    }

    try {
      const response = await fetch(
        "http://localhost:5911/api/v1/feedback/response",
        {
          method: "POST",
          body: formDataToSend, // Use FormData
        }
      );

      const data = await response.json();
      if (response.ok) {
        setMessage("Feedback submitted successfully.");
        setFormData({
          name: "",
          email: "",
          feedback: "",
          branch: "",
          session: "",
          course: "",
          image: null, // Reset image
        });
      } else {
        // Provide more information on the error
        setMessage(
          data.message || "Error submitting feedback. Please try again."
        );
      }
    } catch (error) {
      setMessage("Network error. Please check your connection.");
      console.error("Submit error:", error); // Log the error for debugging
    } finally {
      setLoading(false);
    }
  };

  const getSessionOptions = () => {
    switch (formData.course) {
      case "B.Tech":
      case "B.Pharma":
        return [
          "2020-2024",
          "2021-2025",
          "2022-2026",
          "2023-2027",
          "2024-2028",
        ];
      case "BBA":
      case "BCA":
        return [
          "2020-2023",
          "2021-2024",
          "2022-2025",
          "2023-2026",
          "2024-2027",
        ];
      case "MCA":
      case "M.Tech":
      case "MBA":
        return [
          "2020-2022",
          "2021-2023",
          "2022-2024",
          "2023-2025",
          "2024-2026",
        ];
      default:
        return [];
    }
  };

  const showBranch =
    formData.course === "B.Tech" || formData.course === "M.Tech";

  return (
    <>
      <div className="container mx-auto py-16 px-6 flex justify-center">
        <div className="bg-gray-800 text-white shadow-lg rounded-lg p-8 w-full max-w-lg">
          <h1 className="text-3xl font-semibold mb-8 text-center">
            Feedback Form
          </h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="mb-4">
              <label
                className="block text-gray-300 text-sm font-medium mb-2"
                htmlFor="name"
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your name"
                required
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-300 text-sm font-medium mb-2"
                htmlFor="email"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="mb-4">
              <label
                className="block text-gray-300 text-sm font-medium mb-2"
                htmlFor="course"
              >
                Course
              </label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="" disabled>
                  Select your course
                </option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.Pharma">B.Pharma</option>
                <option value="BBA">BBA</option>
                <option value="BCA">BCA</option>
                <option value="MCA">MCA</option>
                <option value="M.Tech">M.Tech</option>
                <option value="MBA">MBA</option>
                <option value="PhD">PhD</option>
              </select>
            </div>
            {formData.course !== "PhD" && formData.course && (
              <div className="mb-4">
                <label
                  className="block text-gray-300 text-sm font-medium mb-2"
                  htmlFor="session"
                >
                  Session
                </label>
                <select
                  name="session"
                  value={formData.session}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="" disabled>
                    Select your session
                  </option>
                  {getSessionOptions().map((session) => (
                    <option key={session} value={session}>
                      {session}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {showBranch && (
              <div className="mb-4">
                <label
                  className="block text-gray-300 text-sm font-medium mb-2"
                  htmlFor="branch"
                >
                  Branch
                </label>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="" disabled>
                    Select your branch
                  </option>
                  <option value="CSE">Computer Science Engineering</option>
                  <option value="IT">Information Technology</option>
                  <option value="ECE">
                    Electronics and Communication Engineering
                  </option>
                  <option value="ME">Mechanical Engineering</option>
                  <option value="EE">Electrical Engineering</option>
                  <option value="CE">Civil Engineering</option>
                </select>
              </div>
            )}
            <div className="mb-6">
              <label
                className="block text-gray-300 text-sm font-medium mb-2"
                htmlFor="feedback"
              >
                Feedback
              </label>
              <textarea
                name="feedback"
                value={formData.feedback}
                onChange={handleChange}
                className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your feedback"
                rows="4"
                required
              />
            </div>
            <div className="mb-6">
              <label
                className="block text-gray-300 text-sm font-medium mb-2"
                htmlFor="image"
              >
                Upload Image
              </label>
              <input
                type="file"
                name="image"
                accept="image/*" // Accept only image files
                onChange={handleImageChange} // Handle file change
                className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-center">
              {loading ? (
                <RingLoader color="#3B82F6" size={30} />
              ) : (
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded transition duration-200"
                >
                  Submit
                </button>
              )}
            </div>
            {message && <p className="text-red-500 mt-4">{message}</p>}
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Page;
