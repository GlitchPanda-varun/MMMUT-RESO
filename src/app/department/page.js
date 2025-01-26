"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Head from "next/head";
import { siteConfig } from "@/app/metadata";

import { FiArrowRight, FiUsers, FiBookOpen } from "react-icons/fi";

const departments = [
  {
    id: 1,
    name: "Civil Engineering",
    slug: "civil-engineering",
    icon: "🏗️",
    description:
      "Focusing on infrastructure development and structural engineering.",
    faculty: [
      {
        name: "Dr. R. K. Singh",
        designation: "Professor",
        image: "/images/faculty/civil/faculty-1.jpg",
      },
      {
        name: "Dr. A. Kumar",
        designation: "Assistant Professor",
        image: "/images/faculty/civil/faculty-2.jpg",
      },
      {
        name: "Dr. M. Sharma",
        designation: "Lecturer",
        image: "/images/faculty/civil/faculty-3.jpg",
      },
    ],
    image: "/images/departments/civil-engineering.jpg",
    vision:
      "To become a premier centre of learning and research in Civil Engineering, nurturing sustainable development by the year 2025.",
    mission: [
      "To provide the quality education in the area of civil engineering to transform students into graduates with high professional values.",
      "To share and disseminate expertise for use in the solution of problems faced by Civil engineering industry and by society.",
      "To insure the continuous improvement in the quality of life of people in the society.",
      "To conduct need-based research projects giving priority to the needs of industry.",
    ],
    courses: [
      {
        name: "Civil Engineering",
        description:
          "The branch of engineering that deals with the design, construction, and maintenance of physical and naturally built environments, including public works such as roads, bridges, canals, dams, and buildings.",
      },
    ],
  },
  {
    id: 2,
    name: "Mechanical Engineering",
    slug: "mechanical-engineering",
    icon: "⚙️",
    description:
      "Exploring the core of mechanical engineering with expertise in curriculum and research.",
    faculty: [
      {
        name: "Dr. P. Verma",
        designation: "Professor",
        image: "/images/faculty/mechanical/faculty-1.jpg",
      },
      {
        name: "Dr. S. Gupta",
        designation: "Assistant Professor",
        image: "/images/faculty/mechanical/faculty-2.jpg",
      },
      {
        name: "Dr. K. Yadav",
        designation: "Lecturer",
        image: "/images/faculty/mechanical/faculty-3.jpg",
      },
    ],
    image: "/images/departments/mechanical-engineering.jpg",
    vision:
      "To advance expertise and research for solving technological challenges of the society.",
    mission: [
      "To provide quality education in mechanical engineering.",
      "To conduct impactful research and innovation.",
      "To encourage collaborations with industries for problem-solving.",
    ],
  },
  {
    id: 3,
    name: "Electrical Engineering",
    slug: "electrical-engineering",
    icon: "⚡",
    description:
      "Developing intellectual potential in electrical engineering for global needs.",
    faculty: [
      {
        name: "Dr. N. Singh",
        designation: "Professor",
        image: "/images/faculty/electrical/faculty-1.jpg",
      },
      {
        name: "Dr. L. Prasad",
        designation: "Assistant Professor",
        image: "/images/faculty/electrical/faculty-2.jpg",
      },
      {
        name: "Dr. A. Dubey",
        designation: "Lecturer",
        image: "/images/faculty/electrical/faculty-3.jpg",
      },
    ],
    image: "/images/departments/electrical-engineering.jpg",
    vision:
      "To develop intellectual potentials with excellence in electrical engineering & technology for global needs.",
    mission: [
      "Empowering students with state-of-art knowledge, technological skills & ethics.",
      "Provide research environment for sustainable technical growth in the area of power and energy.",
      "Providing effective solutions for industries through research and consultancy.",
      "Exposure to standard electrical safety measures and practices.",
      "Encourage new and non-conventional energy technology for sustainable development and environmental stewardship.",
    ],
  },
  {
    id: 4,
    name: "Computer Science & Engineering",
    slug: "computer-science-engineering",
    icon: "💻",
    description:
      "Innovating and excelling in the field of Computer Science and Engineering.",
    faculty: [
      {
        name: "Dr. V. Tripathi",
        designation: "Professor",
        image: "/images/faculty/cse/faculty-1.jpg",
      },
      {
        name: "Dr. S. Mishra",
        designation: "Assistant Professor",
        image: "/images/faculty/cse/faculty-2.jpg",
      },
      {
        name: "Dr. R. Tiwari",
        designation: "Lecturer",
        image: "/images/faculty/cse/faculty-3.jpg",
      },
    ],
    image: "/images/departments/computer-science-engineering.jpg",
    vision:
      "To become a leader of education, research and innovation in the area of Computer Science and Engineering and to produce undergraduates who are globally recognized as innovative and well-prepared computing professionals.",
    mission: [
      "To create, share and disseminate knowledge through research and education in the theory and application of computing.",
      "To train the students in different aspects of the computing discipline for enhancing, augmenting, and updating their technical skills.",
      "To inculcate the spirit of analysis, teamwork, innovation, and professionalism among the students.",
    ],
  },
  {
    id: 5,
    name: "Electronics & Communication Engineering",
    slug: "electronics-communication-engineering",
    icon: "📡",
    description:
      "Building proficient engineers with values for professional excellence.",
    faculty: [
      {
        name: "Dr. K. Pandey",
        designation: "Professor",
        image: "/images/faculty/ece/faculty-1.jpg",
      },
      {
        name: "Dr. A. Singh",
        designation: "Assistant Professor",
        image: "/images/faculty/ece/faculty-2.jpg",
      },
      {
        name: "Dr. M. Verma",
        designation: "Lecturer",
        image: "/images/faculty/ece/faculty-3.jpg",
      },
    ],
    image: "/images/departments/electronics-communication-engineering.jpg",
    vision:
      "To build proficient engineers capable of professional excellence and contributing to the evolution of technology.",
    mission: [
      "To provide a vibrant learning environment for innovation and creativity.",
      "To ensure continuous improvement of laboratory resources.",
      "To encourage students for industrial exposure and participation in technical and cultural activities.",
    ],
  },
  {
    id: 6,
    name: "Information Technology & Computer Application",
    slug: "information-technology",
    icon: "🌐",
    description:
      "Aiming to achieve national and international recognition in IT and Computer Applications.",
    faculty: [
      {
        name: "Dr. K. Pandey",
        designation: "Professor",
        image: "/images/faculty/ece/faculty-1.jpg",
      },
      {
        name: "Dr. A. Singh",
        designation: "Assistant Professor",
        image: "/images/faculty/ece/faculty-2.jpg",
      },
      {
        name: "Dr. M. Verma",
        designation: "Lecturer",
        image: "/images/faculty/ece/faculty-3.jpg",
      },
    ],
    image:
      "To become a pioneer in the field of Information Technology and Computer Applications at a global level.",
    vision:
      "To become a pioneer in the field of Information Technology and Computer Applications at a global level.",
    mission: [
      "To offer state-of-art education in Information Technology to keep pace with industry requirements.",
      "To promote quality research in the field of IT and its applications.",
      "To ensure the holistic development of the students by inculcating value-based, socially committed professionalism.",
    ],
  },
];

// Add metadata export
export const metadata = {
  title: "Academic Departments | MMMUT Engineering College",
  description:
    "Explore our diverse range of engineering departments at MMMUT, including Civil, Mechanical, Electrical, Computer Science, Electronics & Communication, and Information Technology.",
  openGraph: {
    title: "Academic Departments | MMMUT Engineering College",
    description:
      "Discover academic programs and departments at MMMUT Engineering College. Learn about our faculty, courses, and research opportunities.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "MMMUT Academic Departments",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Academic Departments | MMMUT Engineering College",
    description: "Explore engineering departments at MMMUT Engineering College",
    images: [siteConfig.ogImage],
  },
};

const DepartmentPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta
          name="keywords"
          content="engineering departments, MMMUT, engineering college, academic programs, engineering courses"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteConfig.url}/department`} />
        <link rel="canonical" href={`${siteConfig.url}/department`} />
      </Head>

      <main className="min-h-screen bg-gradient-to-b from-[#030712] via-[#0A1120] to-[#0F172A] text-white">
        {/* Background Patterns */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A1120]/50 to-[#0A1120] pointer-events-none" />

        <div className="relative px-4 sm:px-6 py-24">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto text-center mb-24"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Discover Academic Programs
            </span>
            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="relative">
                <span className="absolute -inset-1 blur-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20" />
                <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  Academic
                </span>
              </span>{" "}
              <span className="text-white">Departments</span>
            </h1>
            <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Explore our diverse range of departments, each committed to
              academic excellence and innovation in their respective fields.
            </p>
          </motion.div>

          {/* Departments Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {departments.map((dept) => (
              <motion.div
                key={dept.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative overflow-hidden rounded-2xl backdrop-blur-xl bg-white/[0.02] border border-white/[0.05] hover:border-indigo-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10"
              >
                {/* Glass Effect Background */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-soft-light" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/[0.02]" />
                </div>

                {/* Content */}
                <div className="relative p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/[0.05] shadow-lg shadow-black/5 backdrop-blur-xl group-hover:shadow-indigo-500/10 transition-all duration-300">
                        {dept.icon}
                      </div>
                    </div>
                    <span className="px-3 py-1.5 text-xs font-medium bg-white/[0.05] rounded-full border border-white/[0.05] backdrop-blur-xl flex items-center gap-1.5">
                      <FiUsers className="w-3.5 h-3.5 text-indigo-400" />
                      {dept.faculty.length} Faculty
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                    {dept.name}
                  </h3>
                  <p className="text-gray-400 mb-8 line-clamp-2 leading-relaxed">
                    {dept.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-6 mb-8 p-4 rounded-xl bg-gradient-to-br from-white/[0.02] to-transparent border border-white/[0.05] backdrop-blur-xl">
                    <div className="flex items-center gap-2 text-gray-400">
                      <div className="p-2 rounded-lg bg-indigo-500/10">
                        <FiUsers className="w-4 h-4 text-indigo-400" />
                      </div>
                      <span className="text-sm">
                        {dept.faculty.length} Faculty
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <div className="p-2 rounded-lg bg-purple-500/10">
                        <FiBookOpen className="w-4 h-4 text-purple-400" />
                      </div>
                      <span className="text-sm">
                        {dept.courses?.length || 1} Courses
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link href={`/department/${dept.slug}`} className="block">
                    <button className="w-full group/btn relative px-6 py-4 rounded-xl text-sm font-medium bg-gradient-to-r from-indigo-500/10 to-purple-500/10 hover:from-indigo-500/20 hover:to-purple-500/20 border border-white/[0.05] transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover/btn:opacity-100 blur-xl transition-opacity" />
                      <div className="relative flex items-center justify-center gap-2">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                          View Department
                        </span>
                        <FiArrowRight className="w-4 h-4 text-purple-400 group-hover/btn:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="relative max-w-3xl mx-auto mt-32 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 blur-3xl" />
            <div className="relative p-10 rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent border border-indigo-500/20 backdrop-blur-xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Get Started
              </span>
              <h2 className="text-3xl font-bold mt-6 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                Want to Learn More?
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Contact our academic office for detailed information about
                departments, courses, and admission procedures.
              </p>
              <button className="px-8 py-4 rounded-xl text-sm font-medium bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-colors shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30">
                Contact Academic Office
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  );
};

export default DepartmentPage;
