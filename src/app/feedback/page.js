"use client";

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
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      fetch("https://server-erh7.onrender.com/api/v1/feedback/response", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
        .then((response) => response.json())
        .then((data) => {
          setLoading(false);
          console.log("Feedback submitted successfully:", data);
          alert("Feedback submitted successfully");
          setFormData({
            name: "",
            email: "",
            feedback: "",
            branch: "",
            session: "",
            course: "",
          });
        });
    } catch (error) {
      setLoading(false);
      console.error("Error submitting feedback:", error);
    }
  };

  // Determine session options based on the selected course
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
        ]; // 4 years
      case "BBA":
      case "BCA":
        return [
          "2020-2023",
          "2021-2024",
          "2022-2025",
          "2023-2026",
          "2024-2027",
        ]; // 3 years
      case "MCA":
      case "M.Tech":
      case "MBA":
        return [
          "2020-2022",
          "2021-2023",
          "2022-2024",
          "2023-2025",
          "2024-2026",
        ]; // 2 years
      default:
        return []; // Hide session for PhD or no course selected
    }
  };

  // Determine if branch should be shown based on the selected course
  const showBranch =
    formData.course === "B.Tech" || formData.course === "M.Tech";

  return (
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
                <option value="ECE">
                  Electronics and Communication Engineering(IoT)
                </option>
                <option value="ME">Mechanical Engineering</option>
                <option value="EE">Electrical Engineering</option>
                <option value="CE">Civil Engineering</option>
                <option value="CH">Chemical Engineering</option>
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
          <div className="flex justify-center">
            {loading ? (
              <RingLoader color="#3B82F6" size={20} />
            ) : (
              <button
                onClick={handleSubmit}
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Submit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Page;
