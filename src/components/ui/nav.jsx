import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
                <div className="relative flex items-center justify-between h-16">
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                        {/* Mobile menu button */}
                        <button
                            onClick={toggleMobileMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                            aria-controls="mobile-menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMobileMenuOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                                </svg>
                            )}
                        </button>
                    </div>
                    <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
                        <div className="flex-shrink-0">
                            <img className="h-8 w-auto" src="/img/logo.svg" alt="Workflow" />
                        </div>
                        <div className="hidden sm:block sm:ml-6">
                            <div className="flex space-x-4">
                                <Link to="/" className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                                <Link to="/jobs" className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Jobs</Link>
                                <Link to="/resources" className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Resources</Link>
                                <Link to="/cutoff" className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Cutoff</Link>
                                <Link to="/placements" className="text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Placements</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile menu, show/hide based on menu state. */}
            {isMobileMenuOpen && (
                <div className="sm:hidden" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        <Link to="/" onClick={closeMobileMenu} className="text-gray-900 block px-3 py-2 rounded-md text-base font-medium">Home</Link>
                        <Link to="/jobs" onClick={closeMobileMenu} className="text-gray-900 block px-3 py-2 rounded-md text-base font-medium">Jobs</Link>
                        <div className="text-gray-900 block px-3 py-2 rounded-md text-base font-medium">Resources</div>
                        <DropdownMobile closeMobileMenu={closeMobileMenu} /> {/* Use the DropdownMobile component */}
                        <Link to="/cutoff" onClick={closeMobileMenu} className="text-gray-900 block px-3 py-2 rounded-md text-base font-medium">Cutoff</Link>
                        <Link to="/placements" onClick={closeMobileMenu} className="text-gray-900 block px-3 py-2 rounded-md text-base font-medium">Placements</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;