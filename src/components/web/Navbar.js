"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SamagraDownload from "./DownloadButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "../../components/ui/avatar";
import { Button } from "../ui/button";
import LoginB from "./LoginB";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  BookOpen,
  Bell,
  Briefcase,
  Users,
  GroupIcon,
  UserCheck,
} from "lucide-react";
import { IoAnalytics } from "react-icons/io5";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResourcesOpen, setResourcesOpen] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  const navRef = useRef(null);
  const resourcesRef = useRef(null);

  useEffect(() => {
    const loggedInStatus = localStorage.getItem("isLoggedIn") === "true";
    const user = localStorage.getItem("user");
    setIsLoggedIn(loggedInStatus);
    if (loggedInStatus && user) {
      setUser(JSON.parse(user));
    }

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
      if (
        resourcesRef.current &&
        !resourcesRef.current.contains(event.target)
      ) {
        setResourcesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const checkTokenExpiration = () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          // Decode the token to get expiration time
          const tokenData = JSON.parse(atob(token.split(".")[1]));
          const expirationTime = tokenData.exp * 1000; // Convert to milliseconds

          if (Date.now() >= expirationTime) {
            // Token has expired
            handleLogout();
            toast.error("Session expired. Please login again.");
          }
        } catch (error) {
          console.error("Error checking token:", error);
          handleLogout();
        }
      }
    };

    // Check token expiration on component mount and every 5 minutes
    checkTokenExpiration();
    const intervalId = setInterval(checkTokenExpiration, 5 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  const handleLogout = () => {
    try {
      localStorage.clear();
      router.push("/auth/Login");
      toast.success("Logged Out Successfully");
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  };

  const navigationLinks = [
    // { name: "Home", href: "/", icon: Home },
    { name: "Admission", href: "/admission", icon: UserCheck },

    { name: "Jobs", href: "/jobs", icon: Briefcase },
    // { name: "Team", href: "/teams", icon: Users },
    { name: "Clubs", href: "/clubs", icon: GroupIcon },
    { name: "Placement", href: "/placement", icon: IoAnalytics },
    { name: "Notices", href: "/notices", icon: Bell },
  ];

  const resourceLinks = [
    { name: "Syllabus", href: "/syllabus" },
    { name: "PYQs", href: "/pyqs" },
    { name: "Assignments", href: "/assignments" },
    { name: "Notes", href: "/notes" },
  ];

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo - Modified for responsive behavior */}
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="https://i.postimg.cc/wxPhqSMZ/logo.png"
                width={40}
                height={40}
                alt="MMMUT_LOGO"
                className="rounded-full"
              />
              <span className="hidden md:inline text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                MMMUT RESO
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </Link>
              ))}

              {/* Resources Dropdown */}
              <div ref={resourcesRef} className="relative">
                <button
                  onClick={() => setResourcesOpen(!isResourcesOpen)}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Resources</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {isResourcesOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                    {resourceLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Hide SamagraDownload on mobile */}
              <div className="hidden md:block">
                <SamagraDownload />
              </div>

              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Avatar className="w-10 h-10 cursor-pointer ring-2 ring-blue-500 hover:ring-blue-600 transition-all">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback>
                        {user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 mt-2 bg-white dark:bg-gray-800 rounded-md shadow-lg">
                    <DropdownMenuLabel className="text-gray-700 dark:text-gray-300">
                      {user?.name || "User"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Link href="/user/Profile" className="w-full">
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer"
                    >
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <LoginB />
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4">
              <div className="flex flex-col space-y-4">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md ${
                      pathname === link.href
                        ? "bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <link.icon className="w-5 h-5" />
                    <span>{link.name}</span>
                  </Link>
                ))}

                {/* Mobile Resources Section */}
                <div className="px-4">
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Resources
                  </div>
                  <div className="ml-4 flex flex-col space-y-2">
                    {resourceLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      {/* <div className="h-16" /> */}

      <ToastContainer />
    </>
  );
};

export default Navbar;
