"use client"

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
    BookOpen,
    Library,
    Wrench,
    Monitor,
    Home,
    Users,
    Coffee,
    ChevronRight,
    Building,
    Trophy,
    Music,
    Code,
    Flag,
    Hotel,
    Mail,
    CreditCard,
    Stethoscope,
    Bus,
    Mic,
    Calendar
} from "lucide-react";

const FacilitiesPage = () => {
    const facilitiesLinks = [
        { title: "Overview", href: "#overview", icon: Building },
        { title: "Library", href: "#library", icon: Library },
        { title: "Workshop", href: "#workshop", icon: Wrench },
        { title: "IT Center", href: "#it-center", icon: Monitor },
        { title: "Hostel", href: "#hostel", icon: Home },
        { title: "Student Activities", href: "#activities", icon: Users },
        { title: "Sports & Culture", href: "#sports-culture", icon: Trophy },
        { title: "Events", href: "#events", icon: Calendar },
        { title: "Other Facilities", href: "#other", icon: Coffee },
    ];

    const studentActivities = [
        {
            title: "Sports Sub Council",
            description: "Organizes various sports events and manages sports facilities including cricket, football, basketball, and indoor games.",
            icon: Trophy
        },
        {
            title: "Cultural Sub Council",
            description: "Promotes cultural activities, organizes cultural festivals, and manages various cultural clubs and societies.",
            icon: Music
        },
        {
            title: "Technical Sub Council",
            description: "Coordinates technical events, workshops, and manages technical clubs to enhance students' technical skills.",
            icon: Code
        },
        {
            title: "NCC & NSS",
            description: "Offers opportunities for national service, personality development, and community engagement.",
            icon: Flag
        }
    ];

    const otherFacilities = [
        {
            title: "Cafeteria",
            description: "Modern cafeteria serving healthy and diverse food options",
            icon: Coffee
        },
        {
            title: "Guest House",
            description: "Comfortable accommodation for visitors and guests",
            icon: Hotel
        },
        {
            title: "Post Office",
            description: "On-campus postal services for students and staff",
            icon: Mail
        },
        {
            title: "Bank",
            description: "Branch office with ATM facility for financial services",
            icon: CreditCard
        },
        {
            title: "Hospital",
            description: "24/7 medical facility with qualified medical staff",
            icon: Stethoscope
        },
        {
            title: "Transportation",
            description: "Regular bus service connecting major city points",
            icon: Bus
        },
        {
            title: "Recording Studio",
            description: "Professional recording facility for academic and creative projects",
            icon: Mic
        }
    ];

    const facilitiesData = [
        {
            id: "library",
            title: "Central Library",
            description: "The Central Library of MMMUT is well-equipped with modern facilities and resources in the form of CD-ROMs, online databases, video courses, books, journals, thesis, reports and other materials.",
            image: "https://www.mmmut.ac.in/images/Lib_in.jpg"
        },
        {
            id: "workshop",
            title: "Workshop Facilities",
            description: "The University has well-equipped workshops with modern machinery and tools to provide hands-on experience to students in various engineering disciplines.",
            image: "https://mmmut.ac.in/images/workshop-2.jpg"
        },
        {
            id: "it-center",
            title: "IT Resource Center",
            description: "State-of-the-art computer labs with high-speed internet connectivity, latest software, and modern computing facilities.",
            image: "https://mmmut.ac.in/images/ITRC.jpg"
        },
        {
            id: "hostel",
            title: "Hostel Accommodation",
            description: "Separate hostels for boys and girls with modern amenities, mess facilities, and recreational areas to ensure a comfortable stay for students.",
            image: "https://www.mmmut.ac.in/images/Mix-Hostel.jpg"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row">
                    {/* Main Content */}
                    <article className="w-full lg:w-3/4 py-8 lg:p-16 lg:pr-12">
                        <div className="max-w-5xl">
                            <header className="mb-8 lg:mb-12">
                                <div className="flex items-center gap-2 lg:gap-3 mb-3 lg:mb-4">
                                    <Building className="w-8 h-8 lg:w-10 lg:h-10 text-blue-500" />
                                    <h1 className="text-3xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                                        Campus Facilities
                                    </h1>
                                </div>
                                <p className="text-sm lg:text-base text-gray-400">
                                    Modern Infrastructure & World-Class Amenities
                                </p>
                                <div className="h-1 w-24 lg:w-32 bg-blue-500/20 rounded-full mt-3 lg:mt-4"></div>
                            </header>

                            {/* Overview Section */}
                            <section id="overview" className="mb-8 lg:mb-16">
                                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                                    <p className="text-gray-300 leading-relaxed">
                                        MMMUT provides state-of-the-art facilities to support academic excellence and student development. This campus is equipped with modern infrastructure, advanced laboratories, and comprehensive amenities to ensure a conducive learning environment.
                                    </p>
                                </div>
                            </section>

                            {/* Facilities Sections */}
                            {facilitiesData.map((facility) => (
                                <section
                                    key={facility.id}
                                    id={facility.id}
                                    className="mb-8 lg:mb-16 transform hover:scale-[1.01] transition-all duration-300"
                                >
                                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/50">
                                        <div className="relative h-[200px] lg:h-[300px]">
                                            <Image
                                                src={facility.image}
                                                alt={facility.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <h2 className="text-2xl lg:text-3xl font-semibold text-white mb-4">
                                                {facility.title}
                                            </h2>
                                            <p className="text-gray-300 leading-relaxed">
                                                {facility.description}
                                            </p>
                                        </div>
                                    </div>
                                </section>
                            ))}

                            {/* Student Activities Section with Sub-councils */}
                            <section id="activities" className="mb-8 lg:mb-16">
                                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                                    <h2 className="text-2xl lg:text-3xl font-semibold text-white mb-6">
                                        Council of Students Activities
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {studentActivities.map((activity, index) => (
                                            <div
                                                key={index}
                                                className="p-6 rounded-lg bg-gray-700/20 hover:bg-gray-700/30 transition-all duration-300"
                                            >
                                                <div className="flex items-center gap-3 mb-3">
                                                    <activity.icon className="w-6 h-6 text-blue-500" />
                                                    <h3 className="text-xl font-semibold text-white">
                                                        {activity.title}
                                                    </h3>
                                                </div>
                                                <p className="text-gray-300 leading-relaxed">
                                                    {activity.description}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            {/* Events Section */}
                            <section id="events" className="mb-8 lg:mb-16">
                                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                                    <h2 className="text-2xl lg:text-3xl font-semibold text-white mb-4">
                                        Events & Activities
                                    </h2>
                                    <div className="space-y-6">
                                        <p className="text-gray-300 leading-relaxed">
                                            The university hosts various technical, cultural, and sports events throughout the academic year, including:
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                            {[
                                                "Annual Technical Fest",
                                                "Cultural Festival",
                                                "Sports Meet",
                                                "Alumni Meet",
                                                "Workshops & Seminars",
                                                "Industry Visits"
                                            ].map((event, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3 p-4 rounded-lg bg-gray-700/20 hover:bg-gray-700/30 transition-colors"
                                                >
                                                    <Calendar className="w-5 h-5 text-blue-500" />
                                                    <span className="text-gray-300">{event}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Enhanced Other Facilities Section */}
                            <section id="other" className="mb-8 lg:mb-16">
                                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                                    <h2 className="text-2xl lg:text-3xl font-semibold text-white mb-6">
                                        Other Facilities
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {otherFacilities.map((facility, index) => (
                                            <div
                                                key={index}
                                                className="flex items-start gap-4 p-4 rounded-lg bg-gray-700/20 hover:bg-gray-700/30 transition-all duration-300"
                                            >
                                                <facility.icon className="w-6 h-6 text-blue-500 mt-1" />
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white mb-2">
                                                        {facility.title}
                                                    </h3>
                                                    <p className="text-sm text-gray-300">
                                                        {facility.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>
                        </div>
                    </article>

                    {/* Navigation - Right Section */}
                    <aside className="hidden lg:block lg:w-1/4 bg-gray-800/30 backdrop-blur-md border-l border-gray-700/50">
                        <div className="sticky top-24 p-8">
                            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                                <h3 className="text-xl font-semibold mb-8 flex items-center gap-2 text-white">
                                    <BookOpen className="w-5 h-5 text-blue-500" />
                                    Quick Navigation
                                </h3>
                                <nav className="space-y-2">
                                    {facilitiesLinks.map((link) => (
                                        <Link
                                            key={link.title}
                                            href={link.href}
                                            className="flex items-center gap-3 p-4 rounded-lg text-gray-300 hover:bg-gray-700/50 hover:text-blue-400 transition-all duration-200 group"
                                        >
                                            <link.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                                            <span className="font-medium">{link.title}</span>
                                            <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
                                        </Link>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </aside>

                    {/* Mobile Navigation */}
                    <nav className="fixed bottom-0 left-0 right-0 bg-gray-800/95 backdrop-blur-md border-t border-gray-700/50 p-2 lg:hidden z-50">
                        <div className="flex justify-around overflow-x-auto">
                            {facilitiesLinks.map((link) => (
                                <a
                                    key={link.title}
                                    href={link.href}
                                    className="flex flex-col items-center p-2 text-gray-400 hover:text-blue-400 min-w-[80px]"
                                >
                                    <link.icon className="w-5 h-5" />
                                    <span className="text-xs mt-1 text-center">{link.title}</span>
                                </a>
                            ))}
                        </div>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default FacilitiesPage;