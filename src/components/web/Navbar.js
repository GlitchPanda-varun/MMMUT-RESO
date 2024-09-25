"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Button } from "../ui/button";
import SamagraDownload from "./DownloadButton";
import { usePathname } from "next/navigation";
import LoginB from "./LoginB";


const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [activeButton, setActiveButton] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const loggedInStatus = localStorage.getItem("isLoggedIn") === "true";
    const user = localStorage.getItem("userName");
    setIsLoggedIn(loggedInStatus);
    if (loggedInStatus && user) {
      setUserName(user);
    }
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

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

  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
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

        {/* Hamburger Icon */}
        <button
          className="lg:hidden flex items-center"
          onClick={toggleMobileMenu}
          aria-label="Toggle Mobile Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-6 items-center">
          <SamagraDownload />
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

        {/* Mobile Menu */}
        <div
          className={`fixed inset-y-0 right-0 w-1/2 h-screen bg-gray-900 bg-opacity-100 backdrop-blur-md z-50 transition-transform transform ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          } lg:hidden flex flex-col justify-center items-center p-8 space-y-12`}
        >
          <button
            className="self-end bg-gray-900 bg-opacity-50 backdrop-blur-md text-white p-3 rounded-lg mb-4"
            onClick={closeMobileMenu}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="bg-gray-800 w-full rounded-md p-4">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="w-full py-6 border-b border-gray-500 flex items-center gap-2"
            >
              <img src="/icons/home.svg" alt="Home Icon" className="w-5 h-5" />
              <span>Home</span>
            </Link>

            <Link
              href="https://play.google.com/store/apps/details?id=com.indigle.samagra"
              onClick={closeMobileMenu}
              className="w-full py-6 border-b border-gray-500 flex items-center gap-2"
            >
              <img
                src="/icons/samagra.svg"
                alt="Samagra Icon"
                className="w-5 h-5"
              />
              <span>Samagra</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="w-full py-6 border-b border-gray-500 flex items-center justify-between"
                  onClick={() => handleButtonClick("Resources")}
                  style={{
                    backgroundColor:
                      activeButton === "Resources" ? "#1E3A8A" : "",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src="/icons/resources.svg"
                      alt="Resources Icon"
                      className="w-5 h-5"
                    />
                    <span>Resources</span>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="w-5 h-5 py-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full bg-gray-900 text-white rounded-md shadow-lg mt-2 py-6">
                <DropdownMenuItem>
                  <Link
                    href="/pyqs"
                    className={`block px-4 py-2 w-40 ${
                      pathname === "/pyqs"
                        ? "bg-gray-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    PYQs
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link
                    href="/syllabus"
                    className={`block px-4 py-2 w-40  ${
                      pathname === "/syllabus"
                        ? "bg-gray-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    Syllabus
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link
                    href="/notes"
                    className={`block px-4 py-2 w-40 ${
                      pathname === "/notes"
                        ? "bg-gray-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    Notes
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link
                    href="/assignments"
                    className={`block px-4 py-2 w-40 ${
                      pathname === "/assignments"
                        ? "bg-gray-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    Assignments
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="#notices"
              onClick={closeMobileMenu}
              className="w-full py-6 border-b border-gray-500 flex items-center gap-2"
            >
              <img
                src="/icons/notices.svg"
                alt="Notices Icon"
                className="w-5 h-5"
              />
              <span>Notices</span>
            </Link>

            <Link
              href="#placement"
              onClick={closeMobileMenu}
              className="w-full py-6 border-b border-gray-500 flex items-center gap-2"
            >
              <img
                src="/icons/placements.svg"
                alt="Placements Icon"
                className="w-5 h-5"
              />
              <span>Placements</span>
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  href="/user/Profile"
                  onClick={closeMobileMenu}
                  className="w-full py-6 border-b border-gray-500 flex items-center gap-2"
                >
                  <img
                    src="/icons/profile.svg"
                    alt="Profile Icon"
                    className="w-5 h-5"
                  />
                  <span>Profile</span>
                </Link>
                <Button
                  onClick={handleLogout}
                  className="w-full py-6 border-b border-gray-500"
                >
                  Logout
                </Button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                className="bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-6 w-full"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      <ToastContainer />
    </>
  );
};

export default Navbar;
