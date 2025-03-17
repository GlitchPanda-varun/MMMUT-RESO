"use client";
import React from "react";
import { motion } from "framer-motion";
import {
    Code,
    Pencil,
    Share2,
    Users,
    CheckCircle,
    ArrowRight,
    Brain,
    Rocket,
    Target,
    Sparkles,
    BookOpen,
    Sprout,
    Heart,
    Star
} from "lucide-react";
import { MMMUT_RESO_Club } from "./MissionAndValues";
const ExplorePage = () => {
    const pillars = [
        {
            title: "Technical Pillar",
            icon: <Code className="w-6 h-6" />,
            color: "from-blue-500/20 to-cyan-500/20",
            iconColor: "text-blue-400",
            role: "The Technical Pillar is the heartbeat of innovation at MMMUT RESO. This team drives all technical endeavors, mastering both software and hardware. They code groundbreaking applications and tackle hardware challenges, empowering the club to lead in the technical domain. Join us to create cutting-edge, functional, and impactful projects!",
            skills: [
                "Full-stack development (MERN Stack: MongoDB, Express, React, Node.js)",
                "Mobile development with React Native/Flutter",
                "Frontend frameworks: React, Angular, Vue.js",
                "Backend technologies: Django, Spring Boot, ASP.NET",
                "Cloud platforms: AWS, Azure, Google Cloud",
                "DevOps tools: Docker, Kubernetes, CI/CD pipelines",
                "Database systems: SQL (MySQL, PostgreSQL), NoSQL (MongoDB, Firebase)",
                "APIs & Microservices architecture",
                "Version control (Git/GitHub/GitLab)",
                "Testing frameworks: Jest, Selenium, Postman",
                "AI/ML implementation: TensorFlow, PyTorch",
                "IoT & Hardware integration (Arduino, Raspberry Pi)"
            ]
        },
        {
            title: "Content Management & Writing Pillar",
            icon: <Pencil className="w-6 h-6" />,
            color: "from-purple-500/20 to-pink-500/20",
            iconColor: "text-purple-400",
            role: "The Content Management & Writing Pillar is the voice and memory of MMMUT RESO. This team crafts, manages, and refines our content, from articles and resources to editorial pieces. They ensure our knowledge is well-documented and our story resonates. Join us to share our journey with the world!",
            skills: [
                "Strong writing and editing skills",
                "Ability to research and present information clearly",
                "SEO/SEM strategy implementation",
                "Technical documentation writing",
                "Content strategy development",
                "CMS platforms (WordPress, Notion, Contentful)",
                "Copywriting/editing (AP Style, Chicago Manual)",
                "Research methodologies & fact-checking",
                "Analytics tools (Google Analytics, SEMrush)",
                "Multilingual content creation",
                "Brand voice consistency management",
                "Content automation tools (ChatGPT, Jasper)",
                "Social media content adaptation",
                "Legal compliance (copyright, plagiarism checks)"
            ]
        },
        {
            title: "Social Media & Outreach Pillar",
            icon: <Share2 className="w-6 h-6" />,
            color: "from-emerald-500/20 to-teal-500/20",
            iconColor: "text-emerald-400",
            role: "The Social Media & Outreach Pillar connects MMMUT RESO to the world. Comprising video editors, photographers, graphic designers, and PR specialists, they showcase our projects and market our initiatives. They build bridges with external communities, amplifying our impact. Join us to make our presence shine!",
            skills: [
                "Platform mastery (Instagram, LinkedIn, Twitter, TikTok)",
                "Graphic design tools (Adobe Creative Suite, Canva)",
                "Video editing (Premiere Pro, DaVinci Resolve)",
                "Social listening & analytics (Hootsuite, Sprout Social)",
                "Paid advertising campaigns (Meta Ads, Google Ads)",
                "Community management strategies",
                "Crisis communication protocols",
                "Influencer collaboration frameworks",
                "Content calendar management",
                "Trend analysis & virality prediction",
                "AR/VR content creation",
                "Email marketing integration (Mailchimp)"
            ]
        },
        {
            title: "Management & Advisory Committee",
            icon: <Users className="w-6 h-6" />,
            color: "from-orange-500/20 to-red-500/20",
            iconColor: "text-orange-400",
            role: "The Management & Advisory Committee is the backbone of MMMUT RESO. Made up of leaders like the Faculty Advisor, President, Vice President, Treasurer, and Secretary, they ensure smooth operations. They offer strategic guidance, financial oversight, and mentorship. Join us to lead and shape our future!",
            skills: [
                "Leadership and organizational abilities",
                "Financial management skills (for Treasurer)",
                "Administrative and documentation skills (for Secretary)",
                "Experience in planning and executing projects",
                "Strategic planning & OKR development",
                "Stakeholder engagement strategies",
                "Risk management frameworks",
                "Conflict resolution methodologies",
                "Performance metric analysis (KPIs, OKRs)",
                "Legal compliance & governance",
                "Data-driven decision making",
                "Ethical leadership principles"
            ]
        }
    ];


    const softSkills = [
        { text: "Teamwork", icon: <Users className="w-5 h-5" /> },
        { text: "Communication", icon: <Share2 className="w-5 h-5" /> },
        { text: "Time Management", icon: <Target className="w-5 h-5" /> },
        { text: "Adaptability", icon: <Brain className="w-5 h-5" /> },
        { text: "Passion", icon: <Rocket className="w-5 h-5" /> },

        { text: "Problem Solving", icon: <Brain className="w-5 h-5" /> },

        { text: "Critical Thinking", icon: <Brain className="w-5 h-5" /> },
        { text: "Decision Making", icon: <Target className="w-5 h-5" /> },



    ];

    const benefitsData = [
        { text: "Skill Development", icon: BookOpen },
        { text: "Networking", icon: Users },
        { text: "Real Impact", icon: Target },
        { text: "Personal Growth", icon: Sprout },
        { text: "Community", icon: Heart },
        { text: "Leadership", icon: Star }
    ];

    const strategies = MMMUT_RESO_Club.MMMUT_RESO_Club.strategies.avoidUnnecessaryActivities;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    const missionAndValues = MMMUT_RESO_Club.MMMUT_RESO_Club;

    return (
        <div className="min-h-screen bg-[#030712] text-white">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="relative max-w-7xl mx-auto space-y-16 sm:space-y-24 px-4 sm:px-6 py-12 sm:py-20 lg:py-32"
            >
                {/* Enhanced Hero Section - More responsive */}
                <motion.div variants={itemVariants} className="text-center space-y-6 sm:space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex justify-center px-2"
                    >
                        <span className="px-3 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 
                            text-indigo-300 text-xs sm:text-sm font-medium border border-indigo-500/20 inline-flex items-center gap-2">
                            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                            Join Our Community
                        </span>
                    </motion.div>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight px-4">
                        <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                            Join Us at
                        </span>{" "}
                        <span className="relative">
                            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                MMMUT RESO
                            </span>
                            <motion.span
                                className="absolute -inset-1 rounded-xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 blur-xl"
                                animate={{
                                    opacity: [0.5, 0.7, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            />
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
                        We are excited that you&apos;re considering becoming
                        a part of our vibrant and innovative club.
                    </p>
                </motion.div>

                {/* Enhanced Pillars Section - Better mobile layout */}
                <motion.div variants={itemVariants} className="space-y-12 sm:space-y-16">
                    <div className="text-center space-y-4 px-4">
                        <span className="px-3 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 
                            text-blue-300 text-xs sm:text-sm font-medium border border-blue-500/20 inline-block">
                            Our Team Structure
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                            Four Pillars of Excellence
                        </h2>
                        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
                            Each pillar represents a crucial aspect of our organization
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-4">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 
                                    to-black/50 border border-gray-800 p-6 sm:p-8 hover:border-indigo-500/30 transition-all duration-500
                                    backdrop-blur-xl`}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-0 
                                    group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="relative space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className={`p-3 rounded-xl bg-white/5 ${pillar.iconColor} 
                                            group-hover:bg-white/10 transition-colors duration-300`}>
                                            {pillar.icon}
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-sm ${pillar.iconColor} 
                                            bg-white/5 group-hover:bg-white/10 transition-colors duration-300`}>
                                            {pillar.title}
                                        </div>
                                    </div>
                                    <p className="text-gray-300 group-hover:text-white transition-colors duration-300">
                                        {pillar.role}
                                    </p>
                                    <div className="space-y-3">
                                        <h4 className="font-medium text-gray-200 group-hover:text-white transition-colors duration-300">
                                            Required Skillset
                                        </h4>
                                        <ul className="space-y-2">
                                            {pillar.skills.map((skill, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-gray-400 
                                                    group-hover:text-gray-300 transition-colors duration-300">
                                                    <CheckCircle className="w-5 h-5 mt-0.5 text-gray-500 
                                                        group-hover:text-gray-400" />
                                                    <span>{skill}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Benefits and Soft Skills Section - Improved mobile layout */}
                <motion.div variants={itemVariants} className="space-y-12">
                    <div className="text-center space-y-4 px-4">
                        <span className="px-3 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 
                            text-emerald-300 text-xs sm:text-sm font-medium border border-emerald-500/20 inline-block">
                            Your Growth
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                            Why Join MMMUT RESO?
                        </h2>
                    </div>

                    {/* Updated grid with better mobile responsiveness */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 px-4">
                        {/* Benefits Section - Full width on mobile */}
                        <div className="md:col-span-8 space-y-6">
                            <div className=" overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-gray-700 
                                scrollbar-track-transparent hover:scrollbar-thumb-gray-600">
                                <div className="space-y-6">
                                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 
                                        to-black/50 border border-gray-800 p-8">
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-50" />
                                        <div className="relative space-y-6">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                                                    <Target className="w-5 h-5" />
                                                </div>
                                                <h3 className="text-xl font-semibold text-gray-200">
                                                    Our Commitment to Meaningful Impact
                                                </h3>
                                            </div>
                                            <div className="grid grid-cols-1 gap-2">
                                                {strategies.map((strategy, index) => (
                                                    <motion.div
                                                        key={index}
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: index * 0.1 }}
                                                        className="group relative overflow-hidden rounded-xl bg-gradient-to-br 
                                                            from-gray-800/50 to-gray-900/50 border border-gray-700/50 p-6
                                                            hover:border-emerald-500/30 transition-all duration-300"
                                                    >
                                                        <div className="space-y-1">
                                                            <div className="flex items-center gap-3">

                                                                <div className="flex flex-col gap-2">
                                                                    <div className="flex items-center gap-2">


                                                                        <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center 
                                                                    justify-center text-emerald-400 group-hover:bg-emerald-500/20 
                                                                    transition-colors duration-300">
                                                                            {index + 1}
                                                                        </div>
                                                                        <h4 className="font-medium text-gray-200 group-hover:text-white 
                                                                    transition-colors duration-300">
                                                                            {strategy.category}
                                                                        </h4>
                                                                    </div>
                                                                    <p className="text-gray-400 group-hover:text-gray-300 pl-2 
                                                                transition-colors duration-300">
                                                                        {strategy.description}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                        </div>
                                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 
                                                            to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity 
                                                            duration-500" />
                                                    </motion.div>
                                                ))}
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Soft Skills Section - Full width on mobile */}
                        <div className="md:col-span-4 space-y-6">
                            <div className=" overflow-y-auto p-2 space-y-6">
                                {/* Mission Section */}
                                <div className="pl-2 pr-2">
                                    <motion.div
                                        whileHover={{ scale: 1.01 }}
                                        className="relative overflow-hidden rounded-2xl bg-gradient-to-br 
                                        from-gray-900/50 to-black/50 border border-gray-800 p-6"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-50" />
                                        <div className="relative space-y-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                                                    <Target className="w-5 h-5" />
                                                </div>
                                                <h3 className="text-lg font-semibold text-gray-200">Our Mission</h3>
                                            </div>
                                            <p className="text-gray-400 leading-relaxed">
                                                {missionAndValues.mission}
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Values Section */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 px-2">
                                        <Star className="w-4 h-4 text-purple-400" />
                                        <h3 className="text-lg font-semibold text-gray-200">Our Values</h3>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3 p-1">
                                        {missionAndValues.branding.values.map((value, index) => (
                                            <motion.div
                                                key={index}
                                                whileHover={{ scale: 1.02 }}
                                                className="group relative overflow-hidden rounded-xl bg-gradient-to-br 
                                                    from-gray-900/50 to-black/50 border border-gray-800 p-4
                                                    hover:border-purple-500/30 transition-all duration-300"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 
                                                    opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                <div className="relative flex items-center gap-3">
                                                    <div className="p-2 rounded-full bg-white/5 text-purple-400 
                                                        group-hover:bg-white/10 transition-colors duration-300">
                                                        <CheckCircle className="w-4 h-4" />
                                                    </div>
                                                    <p className="text-gray-300 font-medium">{value}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* What We Do Section */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 px-2">
                                        <Rocket className="w-4 h-4 text-emerald-400" />
                                        <h3 className="text-lg font-semibold text-gray-200">What We Do</h3>
                                    </div>
                                    <div className="space-y-3 p-1">
                                        {missionAndValues.strategies.WhatWeDo.map((item, index) => (
                                            <motion.div
                                                key={index}
                                                whileHover={{ scale: 1.01 }}
                                                className="group relative overflow-hidden rounded-xl bg-gradient-to-br 
                                                    from-gray-900/50 to-black/50 border border-gray-800 p-4
                                                    hover:border-emerald-500/30 transition-all duration-300"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 
                                                    opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                <div className="relative space-y-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className="p-1.5 rounded-full bg-white/5 text-emerald-400 
                                                            group-hover:bg-white/10 transition-colors duration-300">
                                                            <Target className="w-4 h-4" />
                                                        </div>
                                                        <h4 className="font-medium text-gray-200">{item.category}</h4>
                                                    </div>
                                                    <p className="text-gray-400 text-sm pl-10">{item.description}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Enhanced CTA Section - Better mobile padding */}
                <motion.div
                    variants={itemVariants}
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/10 
                        to-purple-500/10 border border-indigo-500/20 p-8 sm:p-12 md:p-16 text-center mx-4"
                >
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
                    <div className="relative space-y-6 sm:space-y-8">
                        <h3 className="text-xl sm:text-2xl font-bold text-white max-w-2xl mx-auto">
                            Ready to Begin Your Journey With Us?
                        </h3>
                        <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
                            Join a movement that fosters innovation, creativity, and collaboration.
                        </p>
                        <motion.a
                            href="mailto:mmmut.xyz@gmail.com"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-medium 
                                bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white 
                                hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all 
                                duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-xl 
                                hover:shadow-purple-500/25"
                        >
                            Apply Now
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </motion.a>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default ExplorePage;