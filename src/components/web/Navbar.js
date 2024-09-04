"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./Navbar.module.css";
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
import LoginB from "./LoginB";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const router = useRouter();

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

  return (
    <>
      <nav className={`${styles.navbar}`}>
        <Link href="/" className="flex items-center gap-1">
          <Image
            src="https://i.postimg.cc/wxPhqSMZ/logo.png"
            width={72}
            height={72}
            alt="MMMUT_LOGO"
            className="p-1"
          />
          <p className="text-[25px] font-extrabold text-white">MMMUT RESO</p>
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
                    <p className="block px-4 py-2">Logout</p>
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
          className={`fixed inset-y-0 right-0 w-1/2 bg-blue-900 z-40 transition-transform transform ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          } lg:hidden flex flex-col items-center justify-center space-y-6`}
        >
          <button className="absolute top-4 right-4 " onClick={closeMobileMenu}>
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

          <Link
            href="/"
            onClick={closeMobileMenu}
            className="w-full text-center py-2 border-b border-black"
          >
            <img
              src="/icons/home.svg"
              alt="Home Icon"
              className="inline w-4 h-4 mr-2"
            />
            Home
          </Link>

          <Link
            href=" https://play.google.com/store/apps/details?id=com.indigle.samagra "
            onClick={closeMobileMenu}
            className="w-full text-center py-2 border-b border-black"
          >
            <img
              src="/icons/samagra.svg"
              alt="Home Icon"
              className="inline w-4 h-4 mr-2"
            />
            Samagra
          </Link>

          <Link
            href="/resources"
            onClick={closeMobileMenu}
            className="w-full text-center py-2 border-b border-black"
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center justify-center w-full p-2 rounded-lg">
                  <img
                    src="/icons/Resources.svg"
                    alt="Resources"
                    className="w-4 h-4 mr-2"
                  />
                  Resources
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg mt-0 py-0">
                <DropdownMenuLabel>Resources</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link href="/pyqs">
                    <p className="block px-4 py-2">PYQs</p>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/syllabus">
                    <p className="block px-4 py-2">Syllabus</p>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/notes">
                    <p className="block px-4 py-2">Notes</p>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/assignments">
                    <p className="block px-4 py-2">Assignments</p>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Link>

          <Link
            href="#notices"
            onClick={closeMobileMenu}
            className="w-full text-center py-2 border-b border-black"
          >
            <img
              src="/icons/notices.svg"
              alt="Home Icon"
              className="inline w-4 h-4 mr-2"
            />
            Notices
          </Link>

          <Link
            href="#placement"
            onClick={closeMobileMenu}
            className="w-full text-center py-2 border-b border-black"
          >
            <img
              src="/icons/placements.svg"
              alt="Home Icon"
              className="inline w-4 h-4 mr-2"
            />
            Placements
          </Link>

          {isLoggedIn ? (
            <>
              <Link
                href="/user/Profile"
                onClick={closeMobileMenu}
                className="w-full text-center py-2 border-b border-black"
              >
                <img
                  src="/icons/profile.svg"
                  alt="Home Icon"
                  className="inline w-4 h-4 mr-2"
                />
                Profile
              </Link>
              <Button
                onClick={handleLogout}
                className="w-full text-center py-2 border-b border-black"
              >
                Logout
              </Button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLogin}
              class=" bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      <ToastContainer />
    </>
  );
};

export default Navbar;
