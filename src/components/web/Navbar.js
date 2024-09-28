"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SamagraDownload from "./DownloadButton";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import LoginB from "./LoginB";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [isResourcesOpen, setResourcesOpen] = useState(false);
  const [isMobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [isUserDropdownOpen, setUserDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const resourcesRef = useRef(null);
  const userDropdownRef = useRef(null);

  useEffect(() => {
    const loggedInStatus = localStorage.getItem("isLoggedIn") === "true";
    const user = localStorage.getItem("userName");
    setIsLoggedIn(loggedInStatus);
    if (loggedInStatus && user) {
      setUserName(user);
    }

    const handleClickOutside = (event) => {
      if (
        resourcesRef.current &&
        !resourcesRef.current.contains(event.target)
      ) {
        setMobileResourcesOpen(false);
        setResourcesOpen(false);
      }
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target)
      ) {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userName");
      localStorage.clear();
      router.push("/auth/Login");
      toast.success("Logged Out Successfully.");
    } catch (error) {
      toast.error("Something went wrong.");
      console.error(error);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    try {
      router.push("/auth/Login");
    } catch (error) {
      return;
    }
  };

  const handleResourceClick = () => {
    setMobileResourcesOpen(false);
  };

  const toggleUserDropdown = () => {
    setUserDropdownOpen(!isUserDropdownOpen);
  };

  return (
    <>
      {/* Top Nav */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          zIndex: 50,
          width: "100%",
          height: "64px",
          padding: "1rem 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background:
            "linear-gradient(135deg, rgba(31, 41, 55, 0.75), rgba(75, 85, 99, 0.75))",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderRadius: "12px",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Link href="/" className="flex items-center gap-1">
          <Image
            src="https://i.postimg.cc/wxPhqSMZ/logo.png"
            width={72}
            height={72}
            alt="MMMUT_LOGO"
            className="p-1"
          />
          <h1 className="text-xl font-extrabold text-gray-900 dark:text-white md:text-5xl lg:text-4xl">
            <span className="text-transparent bg-clip-text bg-gradient-to-r gap-2 to-blue-400 from-zinc-400">
              MMMUT RESO
            </span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-6 items-center">
          <SamagraDownload />
          <div className="hidden lg:flex space-x-6 items-center">
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="font-bold text-white">{userName}</button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-black rounded-md shadow-lg mt-2">
                  <DropdownMenuLabel>Quick Access</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link href="/user/Profile">
                      <p className="block px-4 py-2">Profile</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Button onClick={handleLogout}>
                      <p className="block px-4 py-6">Logout</p>
                    </Button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <LoginB />
            )}
          </div>
        </div>

        {/* Mobile View Login/Username */}
        <div className="lg:hidden flex items-center">
          {isLoggedIn ? (
            <div className="relative" ref={userDropdownRef}>
              <button
                className="font-bold text-white focus:outline-none"
                onClick={toggleUserDropdown}
              >
                {userName}
              </button>
              {isUserDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-48 bg-black rounded-md shadow-lg z-50"
                  style={{
                    padding: "10px",
                    marginTop: "5px",
                    border: "1px solid #444",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                  }}
                >
                  <Link href="/user/Profile">
                    <p className="block px-4 py-2 text-gray-200 hover:bg-gray-600">
                      Profile
                    </p>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 mt-2 bg-gray-800 text-white hover:bg-gray-600 rounded-md"
                    style={{ transition: "background-color 0.2s ease-in-out" }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <LoginB />
          )}
        </div>
      </nav>

      {/* Mobile Bottom Menu (hidden on tablets) */}
      <div
        className="fixed bottom-0 left-0 w-full bg-gray-900 text-white flex justify-between items-center p-4 shadow-md md:hidden"
        style={{ height: "64px", zIndex: 100 }}
      >
        <Link href="/" className="flex flex-col items-center">
          <img src="https://firebasestorage.googleapis.com/v0/b/mmmut-reso.appspot.com/o/dependencies%2Ficons%2Fhome.svg?alt=media&token=901d3c9b-3928-464d-b300-2908cd6ac51c" 
          alt="Home Icon" 
          className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </Link>

        <Link
          href="https://play.google.com/store/apps/details?id=com.indigle.samagra"
          className="flex flex-col items-center"
        >
          <img
            src="https://firebasestorage.googleapis.com/v0/b/mmmut-reso.appspot.com/o/dependencies%2Ficons%2Fsamagra.svg?alt=media&token=bf9ab6c2-dce4-49e2-b301-3c9d025d42c5"
            alt="Samagra Icon"
            className="w-6 h-6"
          />
          <span className="text-xs">Samagra</span>
        </Link>

        <div className="relative" ref={resourcesRef}>
          <button
            onClick={() => setMobileResourcesOpen(!isMobileResourcesOpen)}
            className="flex flex-col items-center"
          >
            <img
              src="https://firebasestorage.googleapis.com/v0/b/mmmut-reso.appspot.com/o/dependencies%2Ficons%2Fresources.svg?alt=media&token=976946a4-a3b0-4936-9394-334179cf5053"
              alt="Resources Icon"
              className="w-6 h-6"
            />
            <span className="text-xs">Resources</span>
          </button>
          {isMobileResourcesOpen && (
            <div className="absolute left-0 -top-28 w-48 bg-gray-700 rounded-md shadow-lg z-50">
              <Link
                href="/syllabus"
                className="block px-4 py-2 text-gray-200 hover:bg-gray-600"
                onClick={handleResourceClick}
              >
                Syllabus
              </Link>
              <Link
                href="/pyqs"
                className="block px-4 py-2 text-gray-200 hover:bg-gray-600"
                onClick={handleResourceClick}
              >
                PYQs
              </Link>
              <Link
                href="/assignments"
                className="block px-4 py-2 text-gray-200 hover:bg-gray-600"
                onClick={handleResourceClick}
              >
                Assignments
              </Link>
            </div>
          )}
        </div>
        <Link href="/notices" className="flex flex-col items-center">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/mmmut-reso.appspot.com/o/dependencies%2Ficons%2Fnotices.svg?alt=media&token=838236c8-fac9-4f50-afbf-d83c570cf19f"
            alt="Notices Icon"
            className="w-6 h-6"
          />
          <span className="text-xs">Notices</span>
        </Link>

        <Link href="/jobs" className="flex flex-col items-center">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/mmmut-reso.appspot.com/o/dependencies%2Ficons%2Fjobs.svg?alt=media&token=76c493c3-24e3-4edc-b501-f235e2fde376"
            alt="Placements Icon"
            className="w-6 h-6"
          />
          <span className="text-xs">Jobs</span>
        </Link>
      </div>
      <ToastContainer />
    </>
  );
};

export default Navbar;
