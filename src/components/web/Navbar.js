"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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


  const handleLogin =()=>{
    router.push("/auth/Login");
  }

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
      <nav className="bg-black text-white  w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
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
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16m-7 6h7"
                    />
                  </svg>
                )}
              </button>
            </div>
            <div className="flex-shrink-0">
              <Link href="/">
                <img
                  className="h-8 w-auto"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo8a0pFQkQRGh4uGchAmzc4LPW7-KzK5IjKg&s"
                  alt="Logo"
                />
              </Link>
            </div>
            <div className="flex-grow flex justify-center">
              <div className="hidden md:block">
                <div className="flex space-x-6">
                  <Link href="/">
                    <p className="hover:text-gray-300">Home</p>
                  </Link>
                  <Link href="/jobs">
                    <p className="hover:text-gray-300">Jobs</p>
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="hover:text-gray-300">Resources</button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg mt-2">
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
                  <Link href="/cutoff">
                    <p className="hover:text-gray-300">Cutoff</p>
                  </Link>
                  <Link href="/placement/stats">
                    <p className="hover:text-gray-300">Placement</p>
                  </Link>
                  <Link href="/notices">
                    <p className="hover:text-gray-300">Notices</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="flex space-x-6">
                <div className="relative group w-32 md:w-40 md:h-11 bg-[#ECECEC] text-center rounded-3xl font-arial transition hover:scale-105 duration-300 cursor-pointer">
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 flex items-center font-semibold font-sans text-lg justify-center text-[#2a2a2b] transition-all duration-500 group-hover:-translate-y-full">
                      <div className="flex items-center gap-3">
                        <span className="text-white">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 333333 333333"
                            className="w-8 h-8"
                            shape-rendering="geometricPrecision"
                            text-rendering="geometricPrecision"
                            image-rendering="optimizeQuality"
                            fillRule="evenodd"
                            clipRule="evenodd"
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
                        <span>Samagra</span>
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
                  <div className="absolute bottom-[calc(100%+18px)] left-1/2 transform -translate-x-1/2 bg-white text-black text-sm rounded-md px-2 py-1 opacity-0 invisible transition-all duration-500 group-hover:opacity-100 group-hover:visible">
                    Size: 17Mb
                    <div className="absolute left-1/2 bottom-full transform -translate-x-1/2 border-[10px] border-transparent border-t-white"></div>
                  </div>
                </div>

                {isLoggedIn ? (
                  <div className="ml-4 bg-transparent border border-white text-white font-bold py-2 px-4 rounded-3xl transition-colors duration-500">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="hover:text-gray-300">
                          {userName}
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg mt-2">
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
                  </div>
                ) : (
                  <button className="ml-4 bg-transparent border border-white hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded-3xl transition-colors duration-500 group">
                    <Link href="/auth/Login">
                      <div className="pl-3 pr-4">
                        <div className="flex gap-2">
                          <span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 448 512"
                              className="w-6 h-6 group-hover:fill-black transition-colors duration-200"
                              fill="white"
                            >
                              <path d="M224 224a96 96 0 1 0 0-192 96 96 0 1 0 0 192zm128-96A128 128 0 1 1 96 128a128 128 0 1 1 256 0zM185.6 418.1l-57.2-76.3C72.6 358.8 32 410.7 32 472l0 8 384 0 0-8c0-61.3-40.6-113.2-96.4-130.1l-57.2 76.3c-19.2 25.6-57.6 25.6-76.8 0zM132.1 307.8c5.8-1.3 11.7 1.2 15.3 5.9l63.9 85.2c6.4 8.5 19.2 8.5 25.6 0l63.9-85.2c3.6-4.7 9.5-7.2 15.3-5.9C391.4 324.3 448 391.5 448 472l0 8c0 17.7-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32l0-8c0-80.5 56.6-147.7 132.1-164.1z" />
                            </svg>
                          </span>
                          <span>Login</span>
                        </div>
                      </div>
                    </Link>
                  </button>
                )}
              </div>
            </div>
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:bg-gray-700 focus:text-white"
              >
                <svg
                  className="h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  {isOpen ? (
                    <path
                      className="block"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M18.364 5.636a1 1 0 0 0-1.414-1.414L12 9.172 7.05 4.222a1 1 0 1 0-1.414 1.414L10.828 12l-5.192 5.192a1 1 0 0 0 1.414 1.414L12 14.828l4.95 4.95a1 1 0 0 0 1.414-1.414L13.172 12l5.192-5.192z"
                    />
                  ) : (
                    <path
                      className="block"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M4 5h16M4 11h16M4 17h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

{/* mobile navbar started */}

        <div className={`${isOpen ? "block" : "hidden"} md:hidden`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/">
              <p className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700">
                Home
              </p>
            </Link>
            <Link href="/jobs">
              <p className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700">
                Jobs
              </p>
            </Link>
            <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="hover:text-gray-300 p-2">Resources</button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg mt-2">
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
            <Link href="/cutoff">
              <p className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700">
                Cutoff
              </p>
            </Link>
            <Link href="/placement">
              <p className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700">
                Placement
              </p>
            </Link>
            <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              SAMAGRA
            </button>
            {isLoggedIn ? (
              <div className="w-full mt-2 bg-transparent border border-white text-white font-bold py-2 px-4 rounded text-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="hover:text-gray-300">{userName}</button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg mt-2">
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
              </div>
            ) : (
              <button onClick={handleLogin} className="w-full mt-2 bg-transparent border border-white hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
                Login
              </button>
            )}
          </div>
        </div>
        </nav>
      <ToastContainer></ToastContainer>
    </>
  );
};

export default Navbar;
