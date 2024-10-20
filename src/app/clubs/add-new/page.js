"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { RingLoader } from "react-spinners";

const ClubForm = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // Loading state for the spinner
  const [formData, setFormData] = useState({
    clubName: "",
    clubDescription: "",
    clubHead: "",
    clubEmail: "",
    clubContact: "",
    clubLocation: "",
    clubType: "Other", // Set default value here
    clubLogo: null,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  useEffect(() => {
    const adminStatus = localStorage.getItem("isClubAdmin") === "true";
    if (!adminStatus) {
      router.push("/auth/Login");
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Set loading to true during form submission

    const form = new FormData();
    for (const key in formData) {
      form.append(key, formData[key]);
    }

    try {
      const response = await fetch(
        "https://server-mmmut-xyz.onrender.com/api/v1/clubs/add-club",
        {
          method: "POST",
          body: form,
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Club added successfully!");
        // Reset form after successful submission
        setFormData({
          clubName: "",
          clubDescription: "",
          clubHead: "",
          clubEmail: "",
          clubContact: "",
          clubLocation: "",
          clubType: "Other",
          clubLogo: null,
        });
      } else {
        throw new Error(data.message || "Error adding club");
      }
    } catch (error) {
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false); // Set loading to false after submission
    }
  };

  return (
    <>
      <header className="text-gray-400 body-font mt-12">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-between">
            <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
              Meet Our{" "}
              <span className="underline underline-offset-3 decoration-8 decoration-blue-400 dark:decoration-blue-600">
                Clubs
              </span>
            </h1>
          </nav>
        </div>
      </header>
      <div className="flex items-center justify-center min-h-screen bg-gray-800 p-12">
        <div className="mx-auto w-full max-w-lg bg-gray-900 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-white mb-6">
            Add Club - Enter Club Details
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="clubName"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Club Name
              </label>
              <input
                type="text"
                name="clubName"
                id="clubName"
                placeholder="Club Name"
                value={formData.clubName}
                onChange={handleChange}
                className="w-full text-sm text-black border border-gray-600 rounded-lg bg-gray-800 py-3 px-4 placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:bg-gray-700"
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="clubDescription"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Club Description (supports Markdown)
              </label>
              <textarea
                name="clubDescription"
                id="clubDescription"
                placeholder="Describe your club"
                value={formData.clubDescription}
                onChange={handleChange}
                className="w-full text-sm text-black border border-gray-600 rounded-lg bg-gray-800 py-3 px-4 placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:bg-gray-700"
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="clubHead"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Club Head
              </label>
              <input
                type="text"
                name="clubHead"
                id="clubHead"
                placeholder="Club Head Name"
                value={formData.clubHead}
                onChange={handleChange}
                className="w-full text-sm text-black font-semibold border border-gray-600 rounded-lg bg-gray-800 py-3 px-4 placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:bg-gray-700"
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="clubEmail"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Club Email
              </label>
              <input
                type="email"
                name="clubEmail"
                id="clubEmail"
                placeholder="Enter your club email"
                value={formData.clubEmail}
                onChange={handleChange}
                className="w-full text-sm text-black font-semibold border border-gray-600 rounded-lg bg-gray-800 py-3 px-4 placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:bg-gray-700"
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="clubContact"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Club Contact
              </label>
              <input
                type="text"
                name="clubContact"
                id="clubContact"
                placeholder="Enter your club contact number"
                value={formData.clubContact}
                onChange={handleChange}
                className="w-full text-sm text-black border border-gray-600 rounded-lg bg-gray-800 py-3 px-4 placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:bg-gray-700"
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="clubType"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Club Type (Optional)
              </label>
              <select
                id="clubType"
                name="clubType"
                value={formData.clubType}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-900 text-black shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="Sports" className="text-black">
                  Sports
                </option>
                <option value="Academic" className="text-black">
                  Academic
                </option>
                <option value="Cultural" className="text-black">
                  Cultural
                </option>
                <option value="Technology" className="text-black">
                  Technology
                </option>
                <option value="Other" className="text-black">
                  Other
                </option>
              </select>
            </div>
            <div className="mb-4">
              <label
                className="block mb-2 text-sm font-medium text-gray-300"
                htmlFor="clubLogo"
              >
                Upload Club Logo
              </label>
              <input
                className="block w-full text-sm text-gray-900 border border-gray-600 rounded-lg cursor-pointer bg-gray-800 py-3 px-4 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600"
                id="clubLogo"
                type="file"
                name="clubLogo"
                onChange={handleChange}
                accept="image/*"
              />
            </div>

            <button
              type="submit"
              className="text-white bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-3 text-center"
              disabled={loading}
            >
              {loading ? <RingLoader color="#ffffff" size={24} /> : "Submit"}
            </button>
          </form>
        </div>
      </div>

      {/* Preview for Markdown club description */}
      <div className="container mx-auto px-4 py-8">
        <h3 className="text-2xl font-bold text-white mb-4">
          Club Description Preview
        </h3>
        <div className="bg-gray-900 text-white p-6 rounded-lg shadow-lg">
          <ReactMarkdown>{formData.clubDescription}</ReactMarkdown>
        </div>
      </div>
    </>
  );
};

export default ClubForm;
