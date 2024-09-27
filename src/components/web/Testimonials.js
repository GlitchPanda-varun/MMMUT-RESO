"use client";

import { useState } from "react";
import { IoArrowBack, IoArrowForward } from "react-icons/io5"; // Import icons for arrows
import { clientReviews } from "../../constants"; // Adjusted path

export default function Testimonials() {
  const visibleItemsCount = 3;
  const totalItems = clientReviews.length;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === totalItems - visibleItemsCount ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalItems - visibleItemsCount : prevIndex - 1
    );
  };

  return (
    <>
      <section className="text-gray-400 body-font">
        <h1 class="mb-4 text-4xl font-extrabold flex justify-center leading-none tracking-tight text-gray-900 md:text-6xl lg:text-6xl dark:text-white">
          <span class="relative">Our Testimonials</span>
        </h1>
        <div className="container px-5 py-24 mx-auto">
          <div className="flex justify-between items-center mb-4">
            <IoArrowBack
              className="cursor-pointer text-2xl"
              onClick={handlePrev}
            />
            <IoArrowForward
              className="cursor-pointer text-2xl"
              onClick={handleNext}
            />
          </div>

          <div className="flex flex-wrap -m-4">
            {clientReviews
              .slice(currentIndex, currentIndex + visibleItemsCount)
              .map((review, index) => (
                <div key={index} className="lg:w-1/3 lg:mb-0 mb-6 p-4">
                  <div className="h-full text-center">
                    <img
                      alt="testimonial"
                      className="w-20 h-20 mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-800 bg-gray-800 bg-opacity-10"
                      src={review.img}
                    />
                    <p className="leading-relaxed">{review.review}</p>
                    <span className="inline-block h-1 w-10 rounded bg-indigo-500 mt-6 mb-4"></span>
                    <h2 className="text-white font-medium title-font tracking-wider text-sm">
                      {review.name}
                    </h2>
                    <p className="text-gray-500">{review.position}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
