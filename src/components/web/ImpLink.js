"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Lottie from "./clubscomponents/LottiePlayer";

const ImpLink = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const links = [
    {
      id: 1,
      title: "Admission",
      description: "Admission related information",
      bgColor: "from-[#FF7E5F] to-[#6E5A7C]", // Refreshing mint colors
      route: "/admission",
      lottieLink:
        "https://lottie.host/67eced01-d83e-4001-959b-40ec7fcb8e34/TMEj5zGNh4.json",
      icon: "💼",
    },
    {
      id: 3,
      title: "Counselling",
      description: "See college ranking and more",
      bgColor: "from-[#4E95FF] to-[#6E5A7C]",
      route: "/cutoff",
      lottieLink:
        "https://lottie.host/7a12545b-dfe5-4ed1-a94f-910584472832/XsFL4y48Wd.json",
      icon: "🎓",
    },
    {
      id: 2,
      title: "Placements",
      description: "College placement statistics",
      bgColor: "from-[#FFBE65] to-[#A98ECC]",
      route: "/placement",
      lottieLink:
        "https://lottie.host/e58f9b9c-e5f9-41ea-b646-e02a885401b4/af8sADjjBa.json",
      icon: "💼",
    },

    {
      id: 4,
      title: "Results",
      description: "See your semester exam result",
      bgColor: "from-[#EDE6FF] to-[#7654F7]",
      route: "http://172.16.1.250:8081/jasperserver/login.html",
      lottieLink:
        "https://lottie.host/67eced01-d83e-4001-959b-40ec7fcb8e34/TMEj5zGNh4.json",
      icon: "📊",
    },
  ];

  const navigateToPage = (page, id) => {
    setSelectedCard(id);
    setLoading(true);
    setTimeout(() => {
      router.push(page);
      setLoading(false);
      setSelectedCard(null);
    }, 500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-400 border border-blue-500/20">
          Quick Access
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Important{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Links
          </span>
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Navigate to important links for semester registration, examination
          results, and more.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4"
      >
        <AnimatePresence>
          {links.map((link) => (
            <motion.div
              key={link.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onHoverStart={() => setHoveredCard(link.id)}
              onHoverEnd={() => setHoveredCard(null)}
              onClick={() => navigateToPage(link.route, link.id)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-300 ${
                selectedCard === link.id ? "ring-4 ring-blue-500" : ""
              }`}
            >
              {/* Card Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${link.bgColor} backdrop-blur-sm transition-all duration-300`}
              />

              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-grid-white/[0.2] bg-[size:20px_20px]" />
              </div>

              {/* Card Content */}
              <div className="relative p-6 h-full flex flex-col">
                {/* Icon Container */}
                <motion.div
                  animate={{
                    scale: hoveredCard === link.id ? 1.1 : 1,
                    y: hoveredCard === link.id ? -5 : 0,
                  }}
                  className="w-20 h-20 bg-white/95 rounded-2xl p-3 shadow-xl mb-6 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/30" />
                  <Lottie link={link.lottieLink} />
                  <span className="absolute top-1 right-1 text-xl">
                    {link.icon}
                  </span>
                </motion.div>

                {/* Text Content */}
                <div className="flex-1 flex flex-col">
                  <motion.h3
                    animate={{
                      scale: hoveredCard === link.id ? 1.05 : 1,
                    }}
                    className="text-2xl font-bold text-white mb-2"
                  >
                    {link.title}
                  </motion.h3>
                  <p className="text-white/90 text-lg">{link.description}</p>

                  {/* Hover Indicator */}
                  <motion.div
                    animate={{
                      opacity: hoveredCard === link.id ? 1 : 0,
                      y: hoveredCard === link.id ? 0 : 10,
                    }}
                    className="mt-4 flex items-center text-white/90"
                  >
                    <span className="text-sm font-medium mr-2">Access Now</span>
                    <motion.svg
                      animate={{
                        x: hoveredCard === link.id ? 5 : 0,
                      }}
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </motion.svg>
                  </motion.div>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  animate={{
                    scale: hoveredCard === link.id ? 1.2 : 1,
                    opacity: hoveredCard === link.id ? 0.3 : 0.1,
                  }}
                  className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white rounded-full blur-2xl"
                />
                <motion.div
                  animate={{
                    scale: hoveredCard === link.id ? 1.2 : 1,
                    opacity: hoveredCard === link.id ? 0.3 : 0.1,
                  }}
                  className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-black rounded-full blur-2xl"
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white/10 p-6 rounded-full"
            >
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ImpLink;
