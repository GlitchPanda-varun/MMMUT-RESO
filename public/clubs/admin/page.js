"use client";
import React, { useState } from "react";
import axios from "axios";

const UploadForm = () => {
  const [eventData, setEventData] = useState({
    eventName: "",
    eventDate: "",
    registrationDate: "",
    eventLink: "",
    eventLocation: "",
    clubSociety: "",
    eventDescription: "",
    eventPoster: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setEventData({
      ...eventData,
      [name]: files ? files[0] : value,
    });

    if (name === "eventPoster" && files.length > 0) {
      setImagePreview(URL.createObjectURL(files[0]));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    let posterBase64 = "";
    if (eventData.eventPoster) {
      const reader = new FileReader();
      reader.readAsDataURL(eventData.eventPoster);
      reader.onloadend = async () => {
        posterBase64 = reader.result.split(",")[1];

        const payload = {
          eventName: eventData.eventName,
          eventDate: eventData.eventDate,
          registrationDeadline: eventData.registrationDate,
          eventLink: eventData.eventLink,
          eventLocation: eventData.eventLocation,
          eventDescription: eventData.eventDescription,
          club: eventData.clubSociety,
          posterName: eventData.eventPoster.name,
          posterType: eventData.eventPoster.type,
          posterBase64: posterBase64,
        };

        try {
          const response = await axios.post(
            "https://server-mmmut-xyz.onrender.com/api/v1/events/add-event",
            payload,
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );
          console.log("Response:", response.data);
          setEventData({
            eventName: "",
            eventDate: "",
            registrationDate: "",
            eventLink: "",
            eventLocation: "",
            clubSociety: "",
            eventDescription: "",
            eventPoster: null,
          });
          setImagePreview(null);
        } catch (error) {
          console.error("Error:", error);
          setErrorMessage("Failed to upload event. Please try again.");
        } finally {
          setIsSubmitting(false);
        }
      };
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-md mt-8">
      <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">
        Add Event
      </h2>

      {errorMessage && (
        <p className="text-red-500 text-center mb-4">{errorMessage}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Event Poster */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Event Poster
          </label>
          <input
            type="file"
            name="eventPoster"
            onChange={handleChange}
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Event Poster"
              className="mt-4 w-24 h-24 rounded-md"
            />
          )}
        </div>

        {/* Event Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Event Name
          </label>
          <input
            type="text"
            name="eventName"
            value={eventData.eventName}
            onChange={handleChange}
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Event Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Event Date
          </label>
          <input
            type="date"
            name="eventDate"
            value={eventData.eventDate}
            onChange={handleChange}
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Registration Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Last Date for Registration
          </label>
          <input
            type="date"
            name="registrationDate"
            value={eventData.registrationDate}
            onChange={handleChange}
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Event Link */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Event Link (Optional)
          </label>
          <input
            type="url"
            name="eventLink"
            value={eventData.eventLink}
            onChange={handleChange}
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Event Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Event Location
          </label>
          <input
            type="text"
            name="eventLocation"
            value={eventData.eventLocation}
            onChange={handleChange}
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Club/Society */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Choose Club/Society
          </label>
          <select
            name="clubSociety"
            value={eventData.clubSociety}
            onChange={handleChange}
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select club/society</option>
            <option value="Cochin">Cochin, KL</option>
            <option value="Mumbai">Mumbai, MH</option>
            <option value="Bangalore">Bangalore, KA</option>
          </select>
        </div>

        {/* Event Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Event Description
          </label>
          <textarea
            name="eventDescription"
            value={eventData.eventDescription}
            onChange={handleChange}
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default UploadForm;
