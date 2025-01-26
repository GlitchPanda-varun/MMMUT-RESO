"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useParams } from "next/navigation";
import Link from "next/link";
import Head from "next/head";
import { siteConfig } from "@/app/metadata";

import {
  FiUsers,
  FiTarget,
  FiBook,
  FiDownload,
  FiCalendar,
  FiClock,
  FiBell,
  FiArrowRight,
} from "react-icons/fi";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";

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
    image: [
      "https://www.mmmut.ac.in/images/a61.jpg",
      "https://www.mmmut.ac.in/images/ME-banner-1.jpg",
      "https://www.mmmut.ac.in/images/CS-Banner-04.jpg",
    ],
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
    image: [
      "https://www.mmmut.ac.in/images/ME-banner-1.jpg",
      "https://www.mmmut.ac.in/images/ME-banner-2.jpg",
      "https://www.mmmut.ac.in/images/ME-banner-3.jpg",
    ],
    vision:
      "To advance expertise and research for solving technological challenges of the society.",
    mission: [
      "To provide quality education in mechanical engineering.",
      "To conduct impactful research and innovation.",
      "To encourage collaborations with industries for problem-solving.",
    ],
    courses: [
      {
        name: "Mechanical Engineering",
        description:
          "The branch of engineering that deals with the design, construction, and maintenance of mechanical systems and components.",
      },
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
    image: [
      "https://www.mmmut.ac.in/images/MElab8.jpg",
      "https://www.mmmut.ac.in/images/MElab10.jpg",
      "https://www.mmmut.ac.in/images/MElab9.jpg",
    ],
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
    image: [
      "https://www.mmmut.ac.in/images/CS-Departmentpic.jpg",
      "https://www.mmmut.ac.in/images/CS-Banner-03.jpg",
      "https://www.mmmut.ac.in/images/CS-Banner-04.jpg",
    ],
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
    image: [
      "https://www.mmmut.ac.in/images/ECE-ban1.jpg",
      "https://www.mmmut.ac.in/images/ECE-ban3.jpg",
      "https://www.mmmut.ac.in/images/ECE-ban2.jpg",
    ],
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
    image: [
      "https://www.mmmut.ac.in/images/IT-banner-1.jpg",
      "https://www.mmmut.ac.in/images/IT-banner-2.jpg",
      "https://www.mmmut.ac.in/images/IT-banner-3.jpg",
    ],
    vision:
      "To become a pioneer in the field of Information Technology and Computer Applications at a global level.",
    mission: [
      "To offer state-of-art education in Information Technology to keep pace with industry requirements.",
      "To promote quality research in the field of IT and its applications.",
      "To ensure the holistic development of the students by inculcating value-based, socially committed professionalism.",
    ],
  },
];
const DepartmentDetail = () => {
  const { slug } = useParams();
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  const department = departments.find((dept) => dept.slug === slug);

  // Early return with proper component structure and metadata
  if (!department) {
    return (
      <>
        <Head>
          <title>Department Not Found | MMMUT Engineering College</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-red-400">
              Department Not Found
            </h1>
            <p className="text-gray-400">
              The requested department could not be found.
            </p>
            <Link
              href="/department"
              className="inline-block mt-4 px-6 py-3 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-colors border border-indigo-500/20"
            >
              View All Departments
            </Link>
          </div>
        </div>
      </>
    );
  }

  // Department-specific metadata
  const pageTitle = `${department.name} Department | MMMUT Engineering College`;
  const pageDescription = `Learn about ${department.name} at MMMUT. ${department.description} Explore our faculty, courses, vision, and mission.`;

  const quickLinks = [
    {
      icon: <FiBook />,
      label: "Syllabus",
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: <FiDownload />,
      label: "Resources",
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      icon: <FiCalendar />,
      label: "Timetable",
      color: "from-orange-500/20 to-red-500/20",
    },
    {
      icon: <FiUsers />,
      label: "Faculty",
      color: "from-green-500/20 to-emerald-500/20",
    },
  ];

  const notices = [
    {
      title: "Mid Semester Examination Schedule",
      date: "2024-03-15",
      type: "Exam",
    },
    {
      title: "Workshop on Advanced Technologies",
      date: "2024-03-20",
      type: "Event",
    },
    {
      title: "Summer Internship Opportunities",
      date: "2024-03-25",
      type: "Career",
    },
  ];

  const carouselImages = [
    {
      url: department.image[0],
      title: department.name,
      description: "Main Department Building",
    },
    {
      url: department.image[1],
      title: "Advanced Laboratory",
      description: "State-of-the-art research facilities",
    },
    {
      url: department.image[2],
      title: "Student Workspace",
      description: "Collaborative learning environment",
    },
  ];

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta
          name="keywords"
          content={`${
            department.name
          }, MMMUT, engineering department, ${department.courses
            .map((c) => c.name)
            .join(", ")}`}
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta
          property="og:url"
          content={`${siteConfig.url}/department/${slug}`}
        />
        <meta property="og:image" content={department.image[0]} />
        <link rel="canonical" href={`${siteConfig.url}/department/${slug}`} />
      </Head>

      <main className="min-h-screen bg-[#030712] text-white">
        <article>
          {/* Updated Carousel Section */}
          <section
            aria-label="Department Images"
            className="relative w-full bg-gradient-to-b from-gray-900 to-[#030712]"
          >
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12">
              <Carousel
                plugins={[plugin.current]}
                className="w-full"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
              >
                <CarouselContent>
                  {carouselImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="relative h-[600px] w-full overflow-hidden rounded-3xl border border-white/10">
                        <Image
                          src={image.url}
                          alt={image.title}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-105"
                          priority={index === 0}
                        />
                        {/* Enhanced Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                        {/* Content Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-12">
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-3"
                          >
                            <h3 className="text-3xl font-bold text-white">
                              {image.title}
                            </h3>
                            <p className="text-lg text-gray-200 max-w-2xl">
                              {image.description}
                            </p>
                          </motion.div>
                        </div>

                        {/* Enhanced Slide Number */}
                        <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                          <span className="text-sm font-medium text-white">
                            {index + 1} / {carouselImages.length}
                          </span>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </section>

          {/* Main Content */}
          <section className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left Column - Department Info */}
              <div className="flex-grow space-y-10">
                {/* Department Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-5xl bg-white/5 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                      {department.icon}
                    </div>
                    <div className="space-y-2">
                      <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                        {department.name}
                      </h1>
                      <p className="text-xl text-gray-400">
                        {department.description}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Vision & Mission */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-8 bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-gray-800"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-indigo-500/10 rounded-xl">
                        <FiTarget className="w-6 h-6 text-indigo-400" />
                      </div>
                      <h2 className="text-2xl font-semibold">Vision</h2>
                    </div>
                    <p className="text-gray-400 text-lg leading-relaxed pl-14">
                      {department.vision}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-indigo-500/10 rounded-xl">
                        <FiTarget className="w-6 h-6 text-indigo-400" />
                      </div>
                      <h2 className="text-2xl font-semibold">Mission</h2>
                    </div>
                    <ul className="space-y-4 pl-14">
                      {department.mission.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-gray-400 text-lg leading-relaxed"
                        >
                          <span className="text-indigo-400 mt-1.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Faculty Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-semibold">Faculty Members</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {department.faculty.map((member) => (
                      <div
                        key={member.name}
                        className="group bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-gray-800 hover:border-indigo-500/30 transition-all duration-300"
                      >
                        <div className="relative h-56 mb-6 rounded-xl overflow-hidden">
                          <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                          {member.name}
                        </h3>
                        <p className="text-gray-400 text-lg">
                          {member.designation}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Sidebar */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:w-96 space-y-8"
              >
                {/* Quick Links */}
                <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-3xl border border-gray-800">
                  <h2 className="text-2xl font-semibold mb-6">Quick Links</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {quickLinks.map((link, index) => (
                      <button
                        key={index}
                        className="group relative p-6 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-10 group-hover:opacity-20 transition-opacity`}
                        />
                        <div className="relative flex flex-col items-center gap-3 text-gray-300 group-hover:text-white transition-colors">
                          <span className="text-2xl">{link.icon}</span>
                          <span className="text-sm font-medium">
                            {link.label}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Important Notices */}
                <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-3xl border border-gray-800">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold">
                      Important Notices
                    </h2>
                    <div className="p-2 bg-indigo-500/10 rounded-xl">
                      <FiBell className="w-5 h-5 text-indigo-400" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {notices.map((notice, index) => (
                      <div
                        key={index}
                        className="group p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer border border-transparent hover:border-indigo-500/20"
                      >
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <h3 className="font-medium group-hover:text-indigo-400 transition-colors">
                              {notice.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                              <FiClock className="w-4 h-4" />
                              <span>
                                {new Date(notice.date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                            {notice.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-6 flex items-center justify-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors p-3 rounded-xl border border-indigo-500/20 hover:border-indigo-500/40 bg-indigo-500/5">
                    <span>View All Notices</span>
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          </section>
        </article>
      </main>
    </>
  );
};

export default DepartmentDetail;
