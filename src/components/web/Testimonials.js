"use client";

import { useState } from "react";
import { IoArrowBack, IoArrowForward } from "react-icons/io5"; // Import icons for arrows
import { clientReviews } from "../../constants"; // Adjusted path

export default function Testimonials() {
  const visibleItemsCount = 3; // Number of testimonials visible at once
  const totalItems = clientReviews.length;
  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to handle the previous button click
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - visibleItemsCount, 0));
  };

  // Function to handle the next button click
  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      Math.min(prevIndex + visibleItemsCount, totalItems - visibleItemsCount)
    );
  };

  // Calculate the items to display based on the current index
  const visibleTestimonials = clientReviews.slice(
    currentIndex,
    currentIndex + visibleItemsCount
  );

  return (
    <section className="c-space my-20">
      <h2 className="head-text text-center mb-8">Testimonials</h2>

      <div className="overflow-hidden w-full">
        {/* Testimonials Row */}
        <div className="flex justify-center gap-4">
          {visibleTestimonials.map((item) => (
            <div
              key={`review-${item.id}`}
              className="p-6 shadow-lg rounded-lg bg-gray-900 text-white flex-shrink-0 w-[30%]"
            >
              <p className="font-light">{item.review}</p>
              <div className="client-content mt-4 flex items-center justify-between">
                <div className="flex gap-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex flex-col">
                    <p className="font-semibold">{item.name}</p>
                    <p className="md:text-base text-sm font-light">
                      {item.position}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows Below Testimonials */}
      <div className="flex justify-center mt-4">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`mx-2 p-2 rounded-full shadow-lg ${
            currentIndex === 0
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-gray-900 hover:bg-gray-700"
          }`}
          aria-label="Previous Testimonials"
        >
          <IoArrowBack size={24} />
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex >= totalItems - visibleItemsCount}
          className={`mx-2 p-2 rounded-full shadow-lg ${
            currentIndex >= totalItems - visibleItemsCount
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-gray-900 hover:bg-gray-700"
          }`}
          aria-label="Next Testimonials"
        >
          <IoArrowForward size={24} />
        </button>
      </div>
    </section>
  );
}