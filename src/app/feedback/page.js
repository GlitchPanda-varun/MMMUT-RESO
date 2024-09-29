"use client";
import Footer from "@/components/web/Footer";
import React, { useState } from "react";
import { RingLoader } from "react-spinners";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../firebase/firebaseConfig"; // Adjust this path if needed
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
        "http://localhost:5911/api/v1/feedback/response",
        feedbackData
      );
      console.log("Response from server:", response.data);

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
    <>
      <div className="container mx-auto py-16 px-6 flex justify-center">
        <div className="bg-gray-800 text-white shadow-lg rounded-lg p-8 w-full max-w-lg">
          <h1 className="text-3xl font-semibold mb-8 text-center">
            Feedback Form
          </h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            {message && (
              <div className="mb-4 text-yellow-500 text-sm">{message}</div>
            )}
            {[
              { label: "Name", name: "name", type: "text", required: true },
              { label: "Email", name: "email", type: "email", required: true },
              {
                label: "Feedback",
                name: "feedback",
                type: "textarea",
                required: true,
              },
              { label: "Branch", name: "branch", type: "text" },
              {
                label: "Session",
                name: "session",
                type: "text",
                required: true,
              },
              { label: "Course", name: "course", type: "text", required: true },
            ].map(({ label, name, type, required }) => (
              <div className="mb-6" key={name}>
                <label
                  className="block text-gray-300 text-sm font-medium mb-2"
                  htmlFor={name}
                >
                  {label}
                </label>
                {type === "textarea" ? (
                  <textarea
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="4"
                    required={required}
                  />
                ) : (
                  <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required={required}
                  />
                )}
              </div>
            ))}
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
                accept="image/*"
                onChange={handleImageChange}
                className="w-full p-3 border border-gray-700 rounded bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              className={`w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={loading}
            >
              {loading ? <RingLoader size={24} color="#ffffff" /> : "Submit"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Page;
