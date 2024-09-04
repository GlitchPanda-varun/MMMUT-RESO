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

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

  const handleLogin = () => {
    router.push("/auth/Login");
  };

  const handleLogout = (e) => {
    try {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("user");
      localStorage.removeItem("userName");
      localStorage.setItem("isLoggedIn", false);
      router.push("/auth/Login");
      toast.success("LoggedOut Successfully.");
    } catch (error) {
      toast.error("Something went Wrong.", error);
      console.log(error);
    }
  };

  return (
    <>
      <nav className="fixed z-50 w-full shadow-lg bg-[#F6F6C9] px-6 py-4 lg:px-10 flex justify-between items-center h-16">
        <Link href="/" className="flex items-center gap-1">
          <Image
            src="https://i.postimg.cc/pT0kWMZm/MMMUT-LOGO-IFK-WHICH-ONE-copy-removebg-preview.png"
            width={72}
            height={72}
            alt="MMMUT_LOGO"
            className="max-sm:size-20 p-1"
          />
          <p className="text-[25px] font-extrabold text-black">MMMUT RESO</p>
        </Link>

        {/* Hamburger Icon */}
        <button
          className="lg:hidden flex items-center "
          onClick={toggleMobileMenu}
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
          <div className="relative group w-8 md:w-36 h-2 md:h-10 bg-[#ECECEC] text-center rounded-3xl font-arial transition hover:scale-105 duration-300 cursor-pointer">
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex items-center font-semibold font-sans text-lg justify-center text-[#2a2a2b] transition-all duration-500 group-hover:-translate-y-full">
                <div className="flex items-center gap-2">
                  <span className="text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 333333 333333"
                      className="w-10 h-10"
                      shape-rendering="geometricPrecision"
                      text-rendering="geometricPrecision"
                      image-rendering="optimizeQuality"
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                    >
                      <defs>
                        <linearGradient
                          id="c"
                          gradientUnits="userSpaceOnUse"
                          x1="161777"
                          y1="83494.9"
                          x2="161777"
                          y2="160738"
                        >
                          <stop offset="0" stop-color="#0ad778" />
                          <stop offset="1" stop-color="#01ef75" />
                        </linearGradient>
                        <linearGradient
                          id="a"
                          gradientUnits="userSpaceOnUse"
                          x1="157831"
                          y1="171301"
                          x2="157831"
                          y2="240739"
                        >
                          <stop offset="0" stop-color="#fe3e4a" />
                          <stop offset="1" stop-color="#e31f50" />
                        </linearGradient>
                        <linearGradient
                          id="b"
                          gradientUnits="userSpaceOnUse"
                          x1="193991"
                          y1="166714"
                          x2="243116"
                          y2="166714"
                        >
                          <stop offset="0" stop-color="#febe00" />
                          <stop offset="1" stop-color="#ffd900" />
                        </linearGradient>
                        <linearGradient
                          id="d"
                          gradientUnits="userSpaceOnUse"
                          x1="142634"
                          y1="119650"
                          x2="142634"
                          y2="208786"
                        >
                          <stop offset="0" stop-color="#02c4ff" />
                          <stop offset="1" stop-color="#01e2ff" />
                        </linearGradient>
                      </defs>
                      <path d="M166667 0c92048 0 166667 74619 166667 166667s-74619 166667-166667 166667S0 258715 0 166667 74619 0 166667 0z" />
                      <path
                        d="M211872 195848l-89298 51780c-2947 1709-4379 2427-7917 2821-735 82-10186-3669-10865-3676l81571-85265 26510 34339z"
                        fill="url(#a)"
                      />
                      <path
                        d="M211886 137567l26045 15039c3594 2076 6709 3598 9413 6917 4403 5405 3829 11600-2515 16817-2804 2306-6589 4219-9754 6055l-23275 13468-26439-34354 26526-23941z"
                        fill="url(#b)"
                      />
                      <path
                        d="M111641 82912c150-9 303-16 455-20 6531-185 9943 2745 15295 5899l84522 48794-26567 23941-73705-78615z"
                        fill="url(#c)"
                      />
                      <path
                        d="M112329 83143l73033 78365-81550 85243c-523-619-981-1305-1376-2047-2530-4763-1820-12094-1820-17469V105279c0-3599-268-7931 325-11684 832-5267 8384-11910 11388-10452z"
                        fill="url(#d)"
                      />
                    </svg>
                  </span>
                  <span className="text-xl">Samagra</span>
                </div>
              </div>
              <span className="absolute -inset-5 flex items-center justify-center text-black top-full transition-all duration-500 group-hover:-top-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  width="24"
                  height="24"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17"
                  ></path>
                </svg>
              </span>
            </div>
            <div className="absolute bottom-[calc(100%+18px)] left-1/2 transform -translate-x-1/2  text-black text-sm rounded-md px-2 py-1 opacity-0 invisible transition-all duration-500 group-hover:opacity-100 group-hover:visible">
              Size: 17Mb
              <div className="absolute left-1/2 bottom-full transform -translate-x-1/2 border-[10px] border-transparent border-t-white"></div>
            </div>
          </div>
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className=" font-bold text-black">{userName}</button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black  rounded-md shadow-lg mt-2">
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
            <button
              type="button"
              onClick={handleLogin}
              class=" bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
            >
              Login
            </button>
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
