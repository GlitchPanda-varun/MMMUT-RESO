"use client";
import React from "react";
import { motion } from "framer-motion";
import {
    Mail,
    Users,
    Target,
    Rocket,
    Code,
    GraduationCap,
    BrainCircuit,
    ArrowRight,
    Send,
} from "lucide-react";

const JoinUs = () => {
    const benefits = [
        {
            icon: <Users className="w-6 h-6" />,
            title: "Teamwork That Drives Success",
            description: "Join forces with passionate students to tackle challenges and achieve extraordinary results together",
            color: "from-blue-500/20 to-indigo-500/20",
            iconColor: "text-blue-400",
            highlight: "Collaborative Excellence"
        },
        {
            icon: <BrainCircuit className="w-6 h-6" />,
            title: "Comprehensive Skill Development",
            description: "Level up your technical, social, and leadership abilities through hands-on experience and mentorship",
            color: "from-purple-500/20 to-pink-500/20",
            iconColor: "text-purple-400",
            highlight: "Growth & Learning"
        },
        {
            icon: <Target className="w-6 h-6" />,
            title: "Showcase Your Potential",
            description: "Build an impressive portfolio and establish yourself as a standout talent in the MMMUT community",
            color: "from-emerald-500/20 to-teal-500/20",
            iconColor: "text-emerald-400",
            highlight: "Career Growth"
        },
        {
            icon: <Rocket className="w-6 h-6" />,
            title: "Create Lasting Impact",
            description: "Transform innovative ideas into real solutions that make a difference in Malvians' lives",
            color: "from-orange-500/20 to-red-500/20",
            iconColor: "text-orange-400",
            highlight: "Innovation"
        },
    ];

    const eligibilityCriteria = [
        {
            highlight: "All Batches Welcome",
            description: "From freshers to final years - your perspective matters"
        },
        {
            highlight: "Any Branch",
            description: "Technical or non-technical background, diversity drives innovation"
        },
        {
            highlight: "All Skill Levels",
            description: "Beginners to experts - there's space for everyone to grow"
        }
    ];

    const activities = [
        {
            title: "Tech Innovation",
            description: "Building cutting-edge solutions that transform the Malvian experience",
            icon: <Code className="w-6 h-6" />,
            gradient: "from-cyan-500/20 to-blue-500/20",
            iconColor: "text-cyan-400",
        },
        {
            title: "Community Events",
            description: "Organizing impactful tech-driven events that bring Malvians together",
            icon: <Users className="w-6 h-6" />,
            gradient: "from-fuchsia-500/20 to-pink-500/20",
            iconColor: "text-fuchsia-400",
        },
        {
            title: "Problem Solving",
            description: "Tackling real-world challenges with creative technological solutions",
            icon: <Target className="w-6 h-6" />,
            gradient: "from-emerald-500/20 to-green-500/20",
            iconColor: "text-emerald-400",
        }
    ];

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
            transition: { duration: 0.5 },
        },
    };

    return (
        <div className="min-h-screen bg-[#030712] text-white px-4 sm:px-6 py-16 lg:py-18">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="max-w-7xl mx-auto space-y-16"
            >
                {/* Hero Section */}
                <motion.div variants={itemVariants} className="text-center space-y-8">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="inline-block mb-4"
                    >
                        <span className="px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 
                          text-indigo-300 text-sm font-medium border border-indigo-500/20">
                            Join Our Community
                        </span>
                    </motion.div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                            Shape the Future at
                        </span>{" "}
                        <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            MMMUT Reso
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
                        Be part of an innovative student community dedicated to transforming MMMUT digital landscape.
                        Together, we build solutions that matter.
                    </p>
                </motion.div>

                {/* New What We Do Section */}
                <motion.div variants={itemVariants} className="space-y-12">
                    <div className="text-center space-y-4">
                        <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 
                            text-blue-300 text-sm font-medium border border-blue-500/20 inline-block">
                            Our Mission
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                            What We Do
                        </h2>
                        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
                            MMMUT Reso is a hub of innovation where teamwork meets technology. Together, we create solutions
                            that make a lasting impact on the Malvian community.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {activities.map((activity, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-black/50 
                                    border border-gray-800 p-8 hover:border-blue-500/30 transition-all duration-300"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${activity.gradient} opacity-0 
                                    group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="relative space-y-4">
                                    <div className={`p-3 rounded-xl bg-white/5 inline-block ${activity.iconColor} 
                                        group-hover:bg-white/10 transition-colors duration-300`}>
                                        {activity.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold text-white">
                                        {activity.title}
                                    </h3>
                                    <p className="text-gray-400 group-hover:text-gray-300">
                                        {activity.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 
                        border border-blue-500/20 p-8 text-center">
                        <div className="space-y-6">
                            <blockquote className="text-xl md:text-2xl text-gray-300 font-medium italic">
                                &quot;Where innovation meets impact - transforming ideas into solutions that matter.&quot;
                            </blockquote>
                            <div className="h-px w-24 mx-auto bg-gradient-to-r from-blue-500/50 to-cyan-500/50" />
                        </div>
                    </div>
                </motion.div>

                {/* Enhanced Benefits Section */}
                <motion.div variants={itemVariants} className="space-y-12">
                    <div className="text-center space-y-4">
                        <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 
                            text-emerald-300 text-sm font-medium border border-emerald-500/20 inline-block">
                            Why Join Us
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                            Benefits of Joining MMMUT Reso
                        </h2>
                        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
                            Unlock a world of opportunities and shape your future while making a meaningful impact
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02, y: -4 }}
                                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-black/50 
                                    backdrop-blur-xl border border-gray-800 p-8 hover:border-emerald-500/30 
                                    transition-all duration-300"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 
                                    group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="relative space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className={`p-3 rounded-xl bg-white/5 inline-block ${benefit.iconColor} 
                                            group-hover:bg-white/10 transition-colors duration-300`}>
                                            {benefit.icon}
                                        </div>
                                        <span className={`text-sm font-medium ${benefit.iconColor}`}>
                                            {benefit.highlight}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-100 group-hover:text-white">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-gray-400 group-hover:text-gray-300">
                                        {benefit.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 
                        border border-emerald-500/20 p-8 text-center">
                        <div className="space-y-6">
                            <p className="text-xl text-gray-300">
                                Join us and be part of a community that values growth, innovation, and meaningful impact.
                            </p>
                            <motion.a
                                href="#join-now"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-medium 
                                    bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 
                                    hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                                <span>Explore Opportunities</span>
                                <ArrowRight className="w-4 h-4" />
                            </motion.a>
                        </div>
                    </div>
                </motion.div>

                {/* New Eligibility Section */}
                <motion.div variants={itemVariants} className="space-y-12">
                    <div className="text-center space-y-4">
                        <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 to-indigo-500/10 
                            text-purple-300 text-sm font-medium border border-purple-500/20">
                            Inclusivity at Core
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                            Who Can Join Us?
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                            At MMMUT Reso, we believe great ideas can come from anyone. Our doors are open to every MMMUT student
                            who dreams of making a difference.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {eligibilityCriteria.map((criteria, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/50 to-black/50 
                                    border border-gray-800 p-8 hover:border-purple-500/30 transition-all duration-300"
                            >
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500 opacity-50" />
                                <div className="space-y-4">
                                    <h3 className="text-xl font-semibold text-white bg-gradient-to-r from-purple-400 to-indigo-400 
                                        bg-clip-text text-transparent">
                                        {criteria.highlight}
                                    </h3>
                                    <p className="text-gray-400">
                                        {criteria.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/20 
                        rounded-2xl p-8 text-center space-y-4">
                        <p className="text-xl text-gray-300">
                            Ready to bring your unique perspective to our community?
                        </p>
                        <motion.a
                            href="mailto:mmmut.xyz@gmail.com?subject=Join%20MMMUT%20Reso"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-medium 
                                bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:from-purple-600 
                                hover:to-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            <span>Start Your Journey</span>
                            <ArrowRight className="w-4 h-4" />
                        </motion.a>
                    </div>
                </motion.div>

                {/* Requirements Section */}
                <motion.div variants={itemVariants} className="space-y-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                            What We&apos;re Looking For
                        </h2>
                        <p className="mt-4 text-gray-400">
                            Passionate individuals who want to make a difference in the MMMUT community
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: <Code />,
                                text: "Tech enthusiasts with innovative mindset",
                            },
                            {
                                icon: <GraduationCap />,
                                text: "Current MMMUT students (all years welcome)",
                            },
                            {
                                icon: <Users />,
                                text: "Collaborative spirit with leadership potential",
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-br from-gray-900/50 to-black/50 
                                border border-gray-800 hover:border-indigo-500/30 transition-all duration-300"
                            >
                                <div className="text-indigo-400">{item.icon}</div>
                                <p className="text-gray-300">{item.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    variants={itemVariants}
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 
                    border border-indigo-500/20 p-8 md:p-12 text-center"
                >
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5" />
                    <div className="relative space-y-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">
                            Ready to Make an Impact?
                        </h2>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Take the first step towards an exciting journey. Share your resume and let&apos;s create something amazing together.
                        </p>
                        <motion.a
                            href="mailto:mmmut.xyz@gmail.com?subject=Join%20MMMUT%20Reso"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-medium 
                            bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 
                            hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            <Mail className="w-5 h-5" />
                            <span>Apply Now</span>
                            <Send className="w-5 h-5" />
                        </motion.a>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default JoinUs;



