"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ClipLoader } from "react-spinners";
import Lottie from "./clubscomponents/LottiePlayer";

const ResourcesList = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const resources = [
    {
      id: 1,
      title: "PYQs",
      description: "Previous Year Question Papers",
      bgColor: "from-orange-400/80 to-orange-600/80",
      route: "/pyqs",
      lottieLink:
        "https://lottie.host/636e0e6f-3170-4d5d-9620-db3309e6e2a6/fX5wtM2PlS.json",
    },
    {
      id: 2,
      title: "Notes",
      description: "Get your course notes",
      bgColor: "from-blue-400/80 to-blue-600/80",
      route: "/notes",
      lottieLink:
        "https://lottie.host/bed5ae41-19cd-4757-9f62-df99c099f7b1/LELaXvJz7R.json",
    },
    {
      id: 3,
      title: "Syllabus",
      description: "View your syllabus",
      bgColor: "from-red-400/80 to-red-600/80",
      route: "/syllabus",
      lottieLink:
        "https://lottie.host/4132b7c6-8230-41fd-b088-003f55e0f971/sICmg36ufP.json",
    },
    {
      id: 4,
      title: "Clubs",
      description: "Grow with Clubs & Societies",
      bgColor: "from-indigo-400/80 to-indigo-600/80",
      route: "/clubs",
      lottieLink:
        "https://lottie.host/aca5766e-3188-441d-9e6f-0e564f2413bd/dmyvpAwhhQ.json",
    },
  ];

  const navigateToPage = (page) => {
    setLoading(true);
    router.push(page);
    setLoading(false);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  return (
    <>
      <motion.div
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {resources.map((resource, index) => (
          <motion.div
            key={resource.id}
            custom={index}
            variants={cardVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setHoveredCard(resource.id)}
            onHoverEnd={() => setHoveredCard(null)}
            onClick={() => navigateToPage(resource.route)}
            className="relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-300
                       hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]"
          >
            {/* Enhanced background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${resource.bgColor} 
                             backdrop-blur-sm transition-all duration-300`}>
              <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5" />
            </div>

            {/* Enhanced content layout */}
            <div className="relative p-6 h-full flex flex-col">
              <motion.div
                animate={{
                  scale: hoveredCard === resource.id ? 1.1 : 1,
                  y: hoveredCard === resource.id ? -5 : 0,
                }}
                className="w-20 h-20 mb-6 bg-white/95 rounded-2xl p-3 shadow-xl"
              >
                <Lottie link={resource.lottieLink} />
              </motion.div>

              {/* Enhanced text content */}
              <div className="flex-1 flex flex-col">
                <motion.h3
                  animate={{
                    scale: hoveredCard === resource.id ? 1.05 : 1,
                  }}
                  className="text-2xl font-bold text-white mb-2"
                >
                  {resource.title}
                </motion.h3>
                <p className="text-white/90 text-lg font-medium">
                  {resource.description}
                </p>

                {/* Enhanced hover indicator */}
                <motion.div
                  animate={{
                    opacity: hoveredCard === resource.id ? 1 : 0,
                    y: hoveredCard === resource.id ? 0 : 10,
                  }}
                  className="mt-4 flex items-center text-white/90"
                >
                  <span className="text-sm font-medium mr-2">Explore Now</span>
                  <motion.svg
                    animate={{
                      x: hoveredCard === resource.id ? 5 : 0,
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
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </motion.svg>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {loading && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
          <ClipLoader size={40} color={"#ffffff"} loading={loading} />
        </div>
      )}
    </>
  );
};

export default ResourcesList;
