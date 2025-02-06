"use client";
import Footer from "../../components/web/Footer";
import React, { useState } from "react";
import { RingLoader } from "react-spinners";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../firebase/firebaseConfig";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
    branch: "",
    session: "",
    course: "",
    image: null,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 2 * 1024 * 1024) {
      setMessage("File size should not exceed 2MB.");
      return;
    }
    if (file && !file.type.startsWith("image/")) {
      setMessage("Please upload a valid image file.");
      return;
    }
    setMessage("");
    setFormData({ ...formData, image: file });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.image) {
      setMessage("Please upload an image.");
      return;
    }

    setLoading(true);
    const storageRef = ref(storage, `feedback/${formData.image.name}`);

    try {
      // Upload the file
      await uploadBytes(storageRef, formData.image);
      const imageUrl = await getDownloadURL(storageRef);

      const feedbackData = {
        ...formData,
        image: imageUrl,
      };

      const response = await axios.post(
        "https://server-mmmut-xyz.onrender.com/api/v1/feedback/response",
        feedbackData
      );

      setFormData({
        name: "",
        email: "",
        feedback: "",
        branch: "",
        session: "",
        course: "",
        image: null,
      });

      setMessage("Feedback submitted successfully");
      toast.success("Feedback submitted successfully");
    } catch (error) {
      console.error("Error submitting feedback:", error.message);
      setMessage("Error submitting feedback: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto py-2 sm:py-12 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 sm:mb-4 animate-fade-in">
              Share Your Feedback
            </h1>
            <p className="text-gray-400 text-base sm:text-lg">
              Help us improve by sharing your experience
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-8 shadow-2xl border border-white/10 hover:border-white/20 transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              {/* Alert Message */}
              {message && (
                <div
                  className={`p-3 sm:p-4 rounded-lg text-sm sm:text-base ${message.includes("success")
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                    } animate-fade-in`}
                >
                  {message}
                </div>
              )}

              {/* Personal Information Section */}
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-lg sm:text-xl font-semibold text-white/90 border-b border-white/10 pb-2">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-gray-300 text-sm font-medium">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 sm:py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm sm:text-base focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 hover:border-white/20"
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-gray-300 text-sm font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 sm:py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm sm:text-base focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 hover:border-white/20"
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
              </div>

              {/* Feedback Section */}
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-lg sm:text-xl font-semibold text-white/90 border-b border-white/10 pb-2">
                  Your Feedback
                </h2>
                <div className="space-y-1.5">
                  <label className="block text-gray-300 text-sm font-medium">
                    Share your thoughts
                  </label>
                  <textarea
                    name="feedback"
                    value={formData.feedback}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm sm:text-base focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 hover:border-white/20 resize-none"
                    required
                    placeholder="Tell us about your experience..."
                  />
                </div>
              </div>

              {/* Academic Details Section */}
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-lg sm:text-xl font-semibold text-white/90 border-b border-white/10 pb-2">
                  Academic Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                  {[
                    { label: "Branch", name: "branch", placeholder: "Your branch" },
                    { label: "Session", name: "session", placeholder: "e.g., 2023-24", required: true },
                    { label: "Course", name: "course", placeholder: "Your course", required: true }
                  ].map((field) => (
                    <div key={field.name} className="space-y-1.5">
                      <label className="block text-gray-300 text-sm font-medium">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 sm:py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm sm:text-base focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 hover:border-white/20"
                        placeholder={field.placeholder}
                        required={field.required}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Upload Section */}
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-lg sm:text-xl font-semibold text-white/90 border-b border-white/10 pb-2">
                  Upload Image
                </h2>
                <div className="mt-1 flex justify-center px-4 sm:px-6 py-4 sm:py-5 border-2 border-white/10 border-dashed rounded-lg hover:border-blue-500/50 transition-all duration-300 bg-white/5">
                  <div className="space-y-2 text-center">
                    <svg
                      className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                    >
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex text-xs sm:text-sm text-gray-400 justify-center">
                      <label className="relative cursor-pointer rounded-md font-medium text-blue-400 hover:text-blue-300 focus-within:outline-none transition-colors duration-200">
                        <span>Upload a file</span>
                        <input
                          type="file"
                          name="image"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="sr-only"
                          required
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG up to 2MB</p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center px-6 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium text-sm sm:text-base transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.01] active:scale-[0.99] disabled:hover:scale-100"
              >
                {loading ? (
                  <RingLoader size={20} color="#ffffff" />
                ) : (
                  "Submit Feedback"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Page;
