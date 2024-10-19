"use client";
import React, { useState } from "react";
import axios from "axios";

const EventUploadForm = () => {
  const [formData, setFormData] = useState({
    clubId: "",
    eventName: "",
    eventDate: "",
    registrationDeadline: "",
    eventLink: "",
    eventLocation: "",
    eventDescription: "",
    poster: null, // This will hold the file
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "poster") {
      setFormData({ ...formData, poster: files[0] }); // Store the file
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = "YOUR_JWT_TOKEN"; // Replace with actual token

    const data = new FormData();
    // Append all form data
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      const response = await axios.post("/api/v1/events", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`, // Include the JWT token in headers
        },
      });
      alert(response.data.message);
      // Optionally, reset the form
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
    }
  };

  return (
    <div>
      <h2>Upload Event</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Club ID:</label>
          <input
            type="text"
            name="clubId"
            value={formData.clubId}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Event Name:</label>
          <input
            type="text"
            name="eventName"
            value={formData.eventName}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Event Date:</label>
          <input
            type="date"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Registration Deadline:</label>
          <input
            type="date"
            name="registrationDeadline"
            value={formData.registrationDeadline}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Event Link:</label>
          <input
            type="url"
            name="eventLink"
            value={formData.eventLink}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Event Location:</label>
          <input
            type="text"
            name="eventLocation"
            value={formData.eventLocation}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Event Description:</label>
          <textarea
            name="eventDescription"
            value={formData.eventDescription}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Poster Image:</label>
          <input
            type="file"
            name="poster"
            accept="image/*"
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Upload Event</button>
      </form>
    </div>
  );
};

export default EventUploadForm;
