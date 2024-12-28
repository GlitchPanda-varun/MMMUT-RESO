"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "../../components/ui/dropdown-menu";
import Button from "../../components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import { sideBarLinks } from "../../NavLinks";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = () => {
      const loggedInStatus = localStorage.getItem("isLoggedIn") === "true";
      setIsLoggedIn(loggedInStatus);

      if (!loggedInStatus) {
        // If not logged in, redirect to login page for protected routes
        const protectedRoutes = [
          "/pyqs",
          "/syllabus",
          "/notes",
          "/assignments",
        ];
        if (protectedRoutes.includes(pathname)) {
          router.push("/auth/Login");
        }
      }
    };

    checkAuth();
    // Listen for storage changes (logout events)
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, [pathname, router]);

  // If not logged in, don't render the component
  if (!isLoggedIn) return null;

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const getLinkClasses = (linkPath) =>
    `flex items-center p-4 rounded-lg justify-start w-full ${
      pathname === linkPath
        ? "bg-blue-500 text-white"
        : "hover:bg-gray-100 dark:hover:bg-gray-800"
    }`;

  return (
    <div
      className="border-r-2 touch-manipulation"
      style={{ WebkitTextSizeAdjust: "100%", textSizeAdjust: "100%" }}
    >
      <div className="sticky left-0 top-0 flex h-screen w-fit flex-col justify-between p-3 pt-20 max-sm:hidden lg:w-[264px] ">
        <div className="flex flex-col gap-6">
          <Link href="/" className={getLinkClasses("/")}>
            <img
              src="https://i.postimg.cc/7YxYjjYZ/home-svgrepo-com.png"
              alt="Home"
              className="w-6 h-6 mr-4"
            />
            Home
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center p-4 rounded-lg justify-start w-full">
                <img
                  src="https://i.postimg.cc/nhNxVWZ7/resources-svgrepo-com-1.png"
                  alt="Resources"
                  className="w-6 h-6 mr-4"
                />
                Resources
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg absolute left-full top-0 mt-2 ml-2 w-48">
              <DropdownMenuLabel>Resources</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link href="/pyqs">
                  <p
                    className={`block px-4 py-2 w-40 ${
                      pathname === "/pyqs"
                        ? "bg-blue-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    PYQs
                  </p>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/syllabus">
                  <p
                    className={`block px-4 py-2 w-40 ${
                      pathname === "/syllabus"
                        ? "bg-blue-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    Syllabus
                  </p>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/notes">
                  <p
                    className={`block px-4 py-2 w-40 ${
                      pathname === "/notes"
                        ? "bg-blue-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    Notes
                  </p>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/assignments">
                  <p
                    className={`block px-4 py-2 w-40 ${
                      pathname === "/assignments"
                        ? "bg-blue-500 rounded-md text-white"
                        : ""
                    }`}
                  >
                    Assignments
                  </p>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {sideBarLinks.map((link) => (
            <Link
              href={link.route}
              key={link.label}
              className={getLinkClasses(link.route)}
            >
              {link.label === "Team" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 512"
                  className="w-6 h-6 mr-2"
                >
                  {/*! Font Awesome Pro 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2024 Fonticons, Inc. */}
                  <defs>
                    <style jsx global>
                      {`
                        .fa-secondary {
                          opacity: 0.4;
                        }
                      `}
                    </style>
                  </defs>
                  <path
                    className="fa-secondary fill-white"
                    d="M0 298.7C0 310.4 9.6 320 21.3 320l213.3 0c.2 0 .4 0 .7 0c-26.6-23.5-43.3-57.8-43.3-96c0-7.6 .7-15 1.9-22.3c-13.6-6.3-28.7-9.7-44.6-9.7l-42.7 0C47.8 192 0 239.8 0 298.7zM64 80a80 80 0 1 0 160 0A80 80 0 1 0 64 80zM404.7 320c.2 0 .4 0 .7 0l213.3 0c11.8 0 21.3-9.6 21.3-21.3C640 239.8 592.2 192 533.3 192l-42.7 0c-15.9 0-31 3.5-44.6 9.7c1.3 7.2 1.9 14.7 1.9 22.3c0 38.2-16.8 72.5-43.3 96zM432 80a80 80 0 1 0 160 0A80 80 0 1 0 432 80z"
                  />
                  <path
                    className="fa-primary fill-white"
                    d="M320 320a96 96 0 1 0 0-192 96 96 0 1 0 0 192zm-58.7 32C187.7 352 128 411.7 128 485.3c0 14.7 11.9 26.7 26.7 26.7l330.7 0c14.7 0 26.7-11.9 26.7-26.7C512 411.7 452.3 352 378.7 352l-117.3 0z"
                  />
                </svg>
              ) : (
                <img
                  src={link.imgURL}
                  alt={link.label}
                  className="w-6 h-6 mr-2"
                />
              )}

              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
