"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";
import { clientReviews } from "../../constants";

/**
 * Testimonials component that displays user reviews in a carousel format
 * with responsive design and smooth animations.
 */
export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Calculate visible items based on viewport
  const visibleItemsCount = isMobile ? 1 : 3;
  const totalItems = clientReviews.length;
  const maxIndex = Math.max(0, totalItems - visibleItemsCount);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkMobile();

    // Add event listener for window resize
    window.addEventListener("resize", checkMobile);

    // Cleanup function
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Navigation handlers with useCallback for performance
  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex >= maxIndex ? 0 : prevIndex + 1
    );
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? maxIndex : prevIndex - 1
    );
  }, [maxIndex]);

  // Auto-advance carousel (optional)
  useEffect(() => {
    const interval = setInterval(handleNext, 8000);
    return () => clearInterval(interval);
  }, [handleNext]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // Get visible reviews based on current index
  const visibleReviews = clientReviews.slice(
    currentIndex,
    currentIndex + visibleItemsCount
  );

  return (
    <section className="py-16 bg-gradient-to-b from-[#000000] to-[#000000]" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 inline-block"
          >
            What Our Users Say
          </h2>
          <div className="mt-4 text-gray-400 max-w-2xl mx-auto">
            <p>
              Hear from our community about their experience with MMMUT RESO
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Previous testimonial"
          >
            <IoArrowBack className="w-6 h-6 text-gray-400 group-hover:text-white" />
          </button>
          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Next testimonial"
          >
            <IoArrowForward className="w-6 h-6 text-gray-400 group-hover:text-white" />
          </button>
        </div>

        {/* Testimonials Carousel */}
        <div
          className="relative overflow-hidden"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="flex gap-6">
            <AnimatePresence mode="wait">
              {visibleReviews.map((review, index) => (
                <TestimonialCard
                  key={`${review.id || index}-${currentIndex}`}
                  review={review}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination Indicators */}
        <div className="flex justify-center gap-2 mt-8" role="tablist">
          {[...Array(maxIndex + 1)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === index
                  ? "bg-blue-500 w-4"
                  : "bg-gray-600 hover:bg-gray-500"
                }`}
              aria-label={`Go to testimonial group ${index + 1}`}
              aria-selected={currentIndex === index}
              role="tab"
              tabIndex={currentIndex === index ? 0 : -1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * TestimonialCard component to display individual review cards
 * @param {Object} props - Component props
 * @param {Object} props.review - The review data
 * @param {number} props.index - The index for animation timing
 */
function TestimonialCard({ review, index }) {
  if (!review) return null;

  // Default values for missing properties
  const {
    name = "Anonymous User",
    position = "User",
    img = "/placeholder-avatar.png",
    review: reviewText = "No review provided",
    rating = 5,
    date = "Recent"
  } = review;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="flex-1 min-w-0"
    >
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 h-full shadow-xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300">
        {/* Profile Section */}
        <div className="flex items-center mb-6">
          <div className="relative">
            <img
              src={img}
              alt={`${name}'s profile`}
              className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
              onError={(e) => {
                e.target.src = "/placeholder-avatar.png";
                e.target.alt = "Default profile";
              }}
            />
            <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-gray-800"></div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            <p className="text-sm text-gray-400">{position}</p>
          </div>
        </div>

        {/* Review Content */}
        <div className="relative">
          <svg
            className="absolute -top-4 -left-4 w-8 h-8 text-gray-700/50"
            fill="currentColor"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6c0-2.2 1.8-4 4-4V8zm12 0c-3.3 0-6 2.7-6 6v10h10V14h-8c0-2.2 1.8-4 4-4V8z" />
          </svg>
          <p className="text-gray-300 leading-relaxed relative z-10 pl-2">
            {reviewText}
          </p>
        </div>

        {/* Rating and Date */}
        <div className="mt-6 pt-6 border-t border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center" aria-label={`Rating: ${rating} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-600"
                    }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-400">{date}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}