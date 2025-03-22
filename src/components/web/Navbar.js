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
  UserPlus2,
  UserRoundCheck,
} from "lucide-react";
import { IoAnalytics } from "react-icons/io5";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  const navRef = useRef(null);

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
    // { name: "Departments", href: "/department", icon: BookOpen },
    { name: "Jobs", href: "/jobs", icon: Briefcase },

    { name: "Clubs", href: "/clubs", icon: GroupIcon },
    { name: "Placement", href: "/placement", icon: IoAnalytics },
    { name: "Our Team", href: "/teams", icon: Users },
    { name: "Join Us", href: "/joinus", icon: UserPlus2 },
  ];

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
      >
        <div className="w-full mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex justify-between items-center h-14">
            {/* Logo section */}
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="https://i.postimg.cc/wxPhqSMZ/logo.png"
                width={32}
                height={32}
                alt="MMMUT_LOGO"
                className="rounded-full"
              />
              <span className="hidden md:inline text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                MMMUT RESO
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 justify-center">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center space-x-1.5 text-xs font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400 ${pathname === link.href
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-600 dark:text-gray-300"
                    }`}
                >
                  <link.icon className="w-3.5 h-3.5" />
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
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
                      <Link href="/user/Profile" className="w-full flex items-center space-x-2">
                        <UserCheck className="w-4 h-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    {/* <DropdownMenuItem>
                      <Link
                        href="https://attendance.mmmut.xyz"
                        target="_blank"
                        className="w-full flex items-center space-x-2 text-blue-600 dark:text-blue-400"
                      >
                        <UserRoundCheck className="w-4 h-4" />
                        <span>Check Attendance</span>
                      </Link>
                    </DropdownMenuItem> */}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer text-red-600 dark:text-red-400"
                    >
                      <div className="flex items-center space-x-2 w-full">
                        <X className="w-4 h-4" />
                        <span>Logout</span>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <LoginB />
              )}

              {/* Mobile menu button - adjusted size */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu - adjusted padding and spacing */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-2">
              <div className="flex flex-col space-y-2">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center space-x-2 px-3 py-1.5 text-xs font-medium rounded-md ${pathname === link.href
                      ? "bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                      }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <link.icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Add spacer for fixed navbar */}
      <div className="h-14" />

      <ToastContainer />
    </>
  );
};

export default Navbar;
