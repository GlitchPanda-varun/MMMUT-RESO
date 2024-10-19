"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Cnavbar from "@/components/web/clubscomponents/Cnavbar";
import { RingLoader } from "react-spinners";

const EventUploadForm = () => {
  const [formData, setFormData] = useState({
    clubId: "",
    eventName: "",
    eventDate: "",
    registrationDeadline: "",
    eventLink: "",
    eventLocation: "",
    eventDescription: "",
    poster: null,
  });

  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(false); // Loading state

  // Fetch clubs when component mounts
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5911/api/v1/clubs/get-clubs"
        );
        const clubData = response.data.map((club) => ({
          id: club._id,
          name: club.clubName,
        }));
        setClubs(clubData);
        console.log("Clubs fetched:", clubData);
      } catch (error) {
        console.error("Error fetching clubs:", error);
      }
    };

    fetchClubs();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "poster") {
      setFormData({ ...formData, poster: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate date fields
    if (
      new Date(formData.registrationDeadline) >= new Date(formData.eventDate)
    ) {
      alert("Registration deadline must be before the event date.");
      return;
    }

    const token = "YOUR_JWT_TOKEN"; // Replace with actual token
    const data = new FormData();

    for (const key in formData) {
      data.append(key, formData[key]);
    }

    setLoading(true); // Set loading to true

    try {
      const response = await axios.post(
        "http://localhost:5911/api/v1/events/add-event",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert(response.data.message);

      setFormData({
        clubId: "",
        eventName: "",
        eventDate: "",
        registrationDeadline: "",
        eventLink: "",
        eventLocation: "",
        eventDescription: "",
        poster: null,
      });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "An error occurred.");
    } finally {
      setLoading(false); // Set loading to false
    }
  };

  return (
    <>
      <div className="bg-gray-800 text-white p-8 rounded-lg shadow-md mt-6 py-6">
        <h2 className="text-2xl font-semibold mb-4">Upload Event</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1">Select Club:</label>
            <select
              name="clubId"
              value={formData.clubId}
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            >
              <option value="">-- Select a Club --</option>
              {clubs.map((club) => (
                <option key={club.id} value={club.id}>
                  {club.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-1">Event Name:</label>
            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Event Date:</label>
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Registration Deadline:</label>
            <input
              type="date"
              name="registrationDeadline"
              value={formData.registrationDeadline}
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Event Link:</label>
            <input
              type="url"
              name="eventLink"
              value={formData.eventLink}
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Event Location:</label>
            <input
              type="text"
              name="eventLocation"
              value={formData.eventLocation}
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Event Description:</label>
            <textarea
              name="eventDescription"
              value={formData.eventDescription}
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Poster Image:</label>
            <input
              type="file"
              name="poster"
              accept="image/*"
              onChange={handleChange}
              required
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full p-2 bg-blue-600 rounded hover:bg-blue-500 transition duration-200"
          >
            {loading ? (
              <RingLoader size={24} color="#fff" loading={loading} />
            ) : (
              "Upload Event"
            )}
          </button>
        </form>
      </div>
    </>
  );
};

export default EventUploadForm;
