"use client";

import { motion } from "framer-motion";
import Lottie from "./clubscomponents/LottiePlayer";

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-[#000000] via-[#000000] to-black">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-[200px]" />

      {/* Main Content */}
      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerChildren}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Column - Animation */}
          <motion.div className="w-full lg:w-1/2" variants={fadeInUp}>
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse" />
              <div className="relative">
                <Lottie
                  link="https://lottie.host/33a686bb-5084-4de9-8374-c6a28d6891e3/esY7My5G0I.json"
                  className="w-full h-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div className="w-full lg:w-1/2 space-y-8" variants={fadeInUp}>
            {/* Section Label */}
            <motion.div variants={fadeInUp} className="inline-block">
              <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                About Us
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold"
            >
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                MMMUT RESO
              </span>
            </motion.h2>

            {/* Description */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                At{" "}
                <span className="font-semibold text-blue-400">MMMUT.XYZ</span>,
                we are dedicated to creating an accessible and dynamic learning
                environment that promotes academic excellence and continuous
                growth.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {[
                  {
                    title: "Comprehensive Resources",
                    description:
                      "Access to notes, previous year questions, and essential study materials",
                  },
                  {
                    title: "Student-Driven",
                    description:
                      "Built by students, for students, understanding your needs",
                  },
                  {
                    title: "Technical Excellence",
                    description:
                      "Leveraging technology to enhance your learning experience",
                  },
                  {
                    title: "Community Focus",
                    description:
                      "Supporting and empowering the student community",
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
                  >
                    <h3 className="text-lg font-semibold text-blue-400 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={fadeInUp} className="pt-6 flex gap-4">

              <a
                href="/joinus"
                className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                Join Us
              </a>
              <a
                href="/about"
                className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                About MMMUT
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
