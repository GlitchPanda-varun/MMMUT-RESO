"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import ResourcesList from "./ResourcesList";
import ImpLink from "./ImpLink";
import {
  FiArrowRight,
  FiBook,
  FiTarget,
  FiClipboard,
  FiArrowDown,
} from "react-icons/fi";

const Info = () => {
  const heroVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const features = [
    {
      icon: <FiBook className="w-8 h-8" />,
      title: "Study Materials",
      description: "Access comprehensive notes, previous papers, and more",
      color: "from-blue-500/20 to-indigo-500/20",
      iconColor: "text-blue-400",
    },
    {
      icon: <FiTarget className="w-8 h-8" />,
      title: "Practice Tests",
      description: "Prepare with our curated mock tests and quizzes",
      color: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
    },
    {
      icon: <FiClipboard className="w-8 h-8" />,
      title: "Assignments",
      description: "Stay updated with latest assignments and submissions",
      color: "from-emerald-500/20 to-teal-500/20",
      iconColor: "text-emerald-400",
    },
  ];

  const resourcesRef = useRef(null);

  const scrollToResources = () => {
    resourcesRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="flex flex-col gap-16 min-h-screen bg-[#030712] text-white px-4 sm:px-6 pb-4">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={heroVariants}
        className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-black"
      >
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#0a0f1c] to-[#0f172a]" />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5" />
          <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-indigo-500/5 to-transparent" />
        </div>

        <div className="relative px-8 py-20 sm:px-16 lg:py-28">
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="max-w-5xl mx-auto text-center space-y-10"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-block mb-8"
            >
              <span
                className="relative px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 
                             text-indigo-300 text-sm font-medium border border-indigo-500/20 
                             hover:border-indigo-500/40 hover:text-indigo-200 transition-all duration-300
                             shadow-[0_0_20px_rgba(99,102,241,0.1)]"
              >
                <span className="relative z-10">
                  Your Academic Success Platform
                </span>
              </span>
            </motion.div>

            {/* Enhanced Main Heading */}
            <div className="space-y-6">
              <motion.h1
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <span
                  className="inline-block bg-clip-text text-transparent bg-gradient-to-r 
                               from-indigo-400 via-purple-400 to-pink-400 hover:from-indigo-300 
                               hover:via-purple-300 hover:to-pink-300 transition-all duration-300"
                >
                  Welcome to
                </span>
                <motion.span
                  className="relative block mt-4 text-4xl md:text-6xl lg:text-7xl"
                  whileHover={{ scale: 1.01 }}
                >
                  <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent">
                    MMMUT Resources
                  </span>
                  <motion.div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-1/3 bg-gradient-to-r 
                             from-indigo-500 via-purple-500 to-pink-500 rounded-full opacity-50"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.span>
              </motion.h1>

              {/* Enhanced Description */}
              <motion.p
                className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                Access comprehensive study materials, resources, and tools
                designed for your academic excellence.
              </motion.p>
            </div>

            {/* Enhanced CTA Buttons */}
            <motion.div className="flex flex-wrap justify-center gap-6 mt-12">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToResources}
                className="group relative px-8 py-4 rounded-xl text-lg font-medium overflow-hidden cursor-pointer
                         shadow-[0_0_20px_rgba(99,102,241,0.2)]"
              >
                <div
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-90 
                             group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="relative flex items-center gap-2 text-white/90 group-hover:text-white transition-colors">
                  <span>Get Started</span>
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  window.location.href =
                    "https://play.google.com/store/apps/details?id=com.indigle.samagra";
                }}
                className="group relative px-8 py-4 rounded-xl text-lg font-medium overflow-hidden cursor-pointer
                         bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/30 
                         hover:bg-white/10 transition-all duration-300"
              >
                <div className="relative flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                  <span>Samagra</span>
                  <div className="">
                    <FiArrowDown className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Resources Section */}
      <motion.div
        ref={resourcesRef}
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="space-y-16 scroll-mt-8"
      >
        <ImpLink />

        {/* Resources Header */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-8 
                     bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl 
                     p-8 rounded-2xl border border-gray-800 shadow-[0_0_30px_rgba(0,0,0,0.3)]"
        >
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-100 to-white bg-clip-text text-transparent">
              Available Resources
            </h2>
            <p className="text-gray-400">
              Discover our comprehensive collection of study materials
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <motion.span
              whileHover={{ scale: 1.02 }}
              className="px-5 py-2.5 bg-indigo-500/10 text-indigo-300 rounded-xl text-sm font-medium 
                       border border-indigo-500/20 hover:border-indigo-500/40 hover:bg-indigo-500/20 
                       transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.1)]"
            >
              Latest Updates
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.02 }}
              className="px-5 py-2.5 bg-purple-500/10 text-purple-300 rounded-xl text-sm font-medium 
                       border border-purple-500/20 hover:border-purple-500/40 hover:bg-purple-500/20 
                       transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.1)]"
            >
              New Resources
            </motion.span>
          </div>
        </div>

        {/* Resources List */}
        <div
          className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl p-8 
                     rounded-2xl border border-gray-800 shadow-[0_0_30px_rgba(0,0,0,0.3)]"
        >
          <ResourcesList />
        </div>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02, translateY: -4 }}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-black/50 
                     backdrop-blur-xl border border-gray-800 p-8 hover:border-indigo-500/30 
                     transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.2)]"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 
                          group-hover:opacity-100 transition-opacity duration-500`}
            />
            <div className="relative space-y-4">
              <div
                className={`p-3 rounded-xl bg-white/5 inline-block ${feature.iconColor} 
                           group-hover:bg-white/10 transition-colors duration-300`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-100 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Info;
