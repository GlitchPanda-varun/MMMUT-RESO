'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Head from 'next/head'

// SEO Metadata Component
const SEOMetadata = () => (
    <Head>
        <title>MMMUT Hostels | Student Accommodation at MMMUT Gorakhpur</title>
        <meta name="description" content="Explore MMMUT's student accommodation facilities including boys and girls hostels. Modern amenities, 24/7 security, and WiFi coverage for all students." />
        <meta name="keywords" content="MMMUT hostels, MMMUT accommodation, student housing, Gorakhpur university hostels, MMMUT campus life" />

        {/* Open Graph / Social Media Meta Tags */}
        <meta property="og:title" content="MMMUT Hostels | Student Accommodation" />
        <meta property="og:description" content="Modern student accommodation facilities at MMMUT Gorakhpur with 24/7 security and full WiFi coverage." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mmmut.ac.in/hostels" />
        <meta property="og:image" content="/images/hostels/hostel-hero.jpg" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MMMUT Hostels | Student Accommodation" />
        <meta name="twitter:description" content="Modern student accommodation facilities at MMMUT Gorakhpur." />
        <meta name="twitter:image" content="/images/hostels/hostel-hero.jpg" />

        {/* Additional SEO Meta Tags */}
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.mmmut.ac.in/hostels" />
        <meta name="author" content="MMMUT Gorakhpur" />
    </Head>
)

const SkeletonCard = () => (
    <div className="bg-[#1a1a1a] rounded-xl shadow-md overflow-hidden animate-pulse border border-gray-800">
        <div className="h-56 bg-gray-800" />
        <div className="p-6">
            <div className="flex items-center justify-between mb-4">
                <div className="h-6 w-1/2 bg-gray-800 rounded" />
                <div className="h-6 w-20 bg-gray-800 rounded-full" />
            </div>
            <div className="space-y-3">
                <div className="h-4 w-3/4 bg-gray-800 rounded" />
                <div className="h-4 w-2/3 bg-gray-800 rounded" />
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800">
                <div className="h-4 w-24 bg-gray-800 rounded mb-3" />
                <div className="space-y-2">
                    <div className="h-4 w-5/6 bg-gray-800 rounded" />
                    <div className="h-4 w-4/6 bg-gray-800 rounded" />
                </div>
            </div>
        </div>
    </div>
)

const HostelCard = ({ hostel }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-800 hover:border-indigo-500/30"
        >
            <div className="relative h-56 w-full overflow-hidden">
                <Image
                    src={hostel.image}
                    alt={hostel.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm font-medium">{hostel.allocated_to}</p>
                </div>
            </div>
            <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors duration-300">
                        {hostel.name}
                    </h3>
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${hostel.allocated_to.includes('Boys')
                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                        : 'bg-pink-500/10 text-pink-400 border border-pink-500/20'
                        }`}>
                        {hostel.allocated_to.includes('Boys') ? 'Boys' : 'Girls'}
                    </span>
                </div>
                {hostel.room_type && (
                    <div className="flex items-center gap-2 text-gray-400 mb-3">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span>{hostel.room_type}</span>
                    </div>
                )}
                <div className="border-t border-gray-800 pt-4 mt-4">
                    <p className="font-medium text-gray-300 mb-3 flex items-center gap-2">
                        <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Wardens
                    </p>
                    <ul className="space-y-2">
                        {hostel.warden.map((warden, index) => (
                            <li key={index} className="flex items-center gap-2 text-gray-400 text-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/50" />
                                {warden}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    )
}

export default function HostelsPage() {
    const [activeTab, setActiveTab] = useState('boys')
    const [isLoading, setIsLoading] = useState(false)

    // Simulate loading when switching tabs
    const handleTabChange = (tab) => {
        setIsLoading(true)
        setActiveTab(tab)
        setTimeout(() => setIsLoading(false), 600)
    }

    const boys_hostels = [
        {
            "name": "Tagore Bhawan",
            "room_type": "Two and Four Seater",
            "allocated_to": "First Year Boys",
            "image": "/images/hostels/tagore.jpg",
            "warden": ["Dr. Sudhanshu Verma", "Dr. Dheerendra Singh"]
        },
        {
            "name": "Vishveswaraya Bhawan",
            "room_type": "Two and Four Seater",
            "allocated_to": "First Year Boys",
            "image": "/images/hostels/vishveswaraya.jpg",
            "warden": ["Prof. P. P. Pandey", "Dr. A. K. Boranwal"]
        },
        {
            "name": "Ramanujan Bhawan",
            "room_type": "Four Seater",
            "allocated_to": "Second Year Boys",
            "image": "/images/hostels/ramanujan.jpg",
            "warden": ["Shri Manish Kumar Srivastava", "Dr. Ravi Shanker"]
        },
        {
            "name": "Ambedkar Bhawan",
            "room_type": "Two and Four Seater",
            "allocated_to": "PHD Final Year and Second Year Boys",
            "image": "/images/hostels/ambedkar.jpg",
            "warden": ["Dr. R. B. Prasad", "Dr. Pradeep Muley"]
        },
        {
            "name": "Tilak Bhawan",
            "room_type": "Four Seater",
            "allocated_to": "Second Year Boys",
            "image": "/images/hostels/tilak.jpg",
            "warden": ["Dr. Gagandeep Bharti", "Dr. Prateek Khare"]
        },
        {
            "name": "Raman Bhawan",
            "allocated_to": "Third Year Boys",
            "room_type": "Single and Three Seater",
            "image": "/images/hostels/raman.jpg",
            "warden": ["Prof. Rajesh Kumar Yadav", "Dr. Prashant Saini", "Sri. Rohit Kumar"]
        },
        {
            "name": "Subhash Bhawan",
            "allocated_to": "Final Year Boys",
            "room_type": "Single and Three Seater",
            "image": "/images/hostels/subhash.jpg",
            "warden": ["Prof. Sudhir Kumar Srivastava", "Dr. Devesh Kumar", "Dr. Anupam Sahu"]
        }
    ]

    const girls_hostels = [
        {
            "name": "New Girls Hostel",
            "room_type": "Three Seater",
            "allocated_to": "First Year Girls",
            "image": "/images/hostels/New-Girls-Hostel.jpg",
            "warden": ["Dr. Sneha Gupta", "Dr. Priyanka Rai"]
        },
        {
            "name": "Saraswati Bhawan",
            "room_type": "Three Seater",
            "allocated_to": "Second and Third Year Girls",
            "image": "/images/hostels/Saraswati.jpg",
            "warden": ["Smt. Meenu", "Miss Priri Singh", "Dr. Bharati Shukla"]
        },
        {
            "name": "Kalpana Chawla Bhawan",
            "room_type": "Three Seater",
            "allocated_to": "Third Year Girls",
            "image": "/images/hostels/Kalpana.jpg",
            "warden": ["Smt. Meenu", "Dr. Bharati Shukla", "Miss Priri Singh"]
        },
        {
            "name": "Sarojani Bhawan",
            "room_type": "Three Seater",
            "allocated_to": "Final Year Girls",
            "image": "/images/hostels/Sarojani.jpg",
            "warden": ["Dr. Pooja Lohia", "Dr. Saba Parveen"]
        },
        {
            "name": "Kasturba Bhawan",
            "room_type": "Three Seater",
            "allocated_to": "Third Year Girls",
            "image": "/images/hostels/Kasturba.jpg",
            "warden": ["Dr. Jyoti", "Smt. Amrita Singh"]
        }
    ]

    return (
        <>
            <SEOMetadata />
            <div className="min-h-screen bg-[#030712]" role="main">
                {/* Semantic Header */}
                <header className="relative border-b border-gray-800" role="banner">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-1 bg-gradient-to-b from-indigo-500 to-blue-600 rounded-full" />
                                <div>
                                    <h4 className="text-gray-400 text-sm font-medium mb-1">
                                        Madan Mohan Malaviya University of Technology
                                    </h4>
                                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                                        Student Accommodation
                                    </h1>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2 text-gray-400">
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                        />
                                    </svg>
                                    <span className="text-sm">Total Hostels: {boys_hostels.length + girls_hostels.length}</span>
                                </div>
                                <div className="h-8 w-px bg-gray-800" />
                                <div className="flex items-center gap-2 text-gray-400">
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                    </svg>
                                    <span className="text-sm">Student Capacity: 2000+</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute inset-x-0 bottom-0">
                        <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
                    </div>
                    <div className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-blue-500/0 via-blue-500/70 to-blue-500/0" />
                </header>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    {/* Stats Section with Semantic HTML */}
                    <section aria-label="Hostel Statistics" className="mb-16">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl shadow-md text-center transform hover:-translate-y-1 transition-all duration-300 border border-gray-800 hover:border-indigo-500/30"
                            >
                                <div className="text-4xl font-bold text-indigo-400 mb-2">{boys_hostels.length}</div>
                                <div className="text-gray-400 font-medium">Boys Hostels</div>
                            </motion.div>
                            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl shadow-md text-center transform hover:-translate-y-1 transition-all duration-300 border border-gray-800 hover:border-pink-500/30">
                                <div className="text-4xl font-bold text-pink-400 mb-2">{girls_hostels.length}</div>
                                <div className="text-gray-400 font-medium">Girls Hostels</div>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl shadow-md text-center transform hover:-translate-y-1 transition-all duration-300 border border-gray-800 hover:border-green-500/30">
                                <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
                                <div className="text-gray-400 font-medium">Security</div>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl shadow-md text-center transform hover:-translate-y-1 transition-all duration-300 border border-gray-800 hover:border-purple-500/30">
                                <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
                                <div className="text-gray-400 font-medium">WiFi Coverage</div>
                            </div>
                        </div>
                    </section>

                    {/* Navigation Section */}
                    <nav aria-label="Hostel Categories" className="mb-16">
                        <div className="flex justify-center space-x-6">
                            <button
                                onClick={() => handleTabChange('boys')}
                                className={`px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 transform hover:-translate-y-0.5 border
                                    ${activeTab === 'boys'
                                        ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 shadow-lg shadow-indigo-500/10'
                                        : 'bg-gray-900 text-gray-400 border-gray-800 hover:bg-gray-800'
                                    }`}
                            >
                                Boys Hostels
                            </button>
                            <button
                                onClick={() => handleTabChange('girls')}
                                className={`px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 transform hover:-translate-y-0.5 border
                                    ${activeTab === 'girls'
                                        ? 'bg-pink-500/10 text-pink-400 border-pink-500/20 shadow-lg shadow-pink-500/10'
                                        : 'bg-gray-900 text-gray-400 border-gray-800 hover:bg-gray-800'
                                    }`}
                            >
                                Girls Hostels
                            </button>
                        </div>
                    </nav>

                    {/* Main Content Section */}
                    <section
                        aria-label={`${activeTab === 'boys' ? 'Boys' : 'Girls'} Hostels List`}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {isLoading ? (
                            Array(6).fill(0).map((_, index) => (
                                <article key={index} aria-label="Loading Hostel Card">
                                    <SkeletonCard />
                                </article>
                            ))
                        ) : (
                            activeTab === 'boys'
                                ? boys_hostels.map((hostel, index) => (
                                    <article
                                        key={index}
                                        aria-label={`${hostel.name} Details`}
                                        itemScope
                                        itemType="https://schema.org/CollegeOrUniversity"
                                    >
                                        <meta itemProp="name" content={hostel.name} />
                                        <meta itemProp="description" content={`${hostel.room_type} hostel for ${hostel.allocated_to}`} />
                                        <HostelCard hostel={hostel} />
                                    </article>
                                ))
                                : girls_hostels.map((hostel, index) => (
                                    <article
                                        key={index}
                                        aria-label={`${hostel.name} Details`}
                                        itemScope
                                        itemType="https://schema.org/CollegeOrUniversity"
                                    >
                                        <meta itemProp="name" content={hostel.name} />
                                        <meta itemProp="description" content={`${hostel.room_type} hostel for ${hostel.allocated_to}`} />
                                        <HostelCard hostel={hostel} />
                                    </article>
                                ))
                        )}
                    </section>
                </div>

                {/* Structured Data */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "CollegeOrUniversity",
                        "name": "Madan Mohan Malaviya University of Technology",
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": "Gorakhpur",
                            "addressRegion": "Uttar Pradesh",
                            "addressCountry": "IN"
                        },
                        "department": {
                            "@type": "Organization",
                            "name": "Student Accommodation",
                            "numberOfEmployees": {
                                "@type": "QuantitativeValue",
                                "value": boys_hostels.length + girls_hostels.length
                            }
                        }
                    })}
                </script>
            </div>
        </>
    )
}
