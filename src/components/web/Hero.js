"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import Button from "../ui/button";
import { usePathname } from "next/navigation";
import { sideBarLinks } from "@/NavLinks";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userName = "User";
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const getLinkClasses = (linkPath) =>
    `flex items-center p-4 rounded-lg justify-start w-full ${
      pathname === linkPath ? "bg-blue-500 text-white" : ""
    }`;

  return (
    <div className="border-r-2">
      <div className="sticky left-0 top-0 flex h-screen w-fit flex-col justify-between p-6 pt-28 max-sm:hidden lg:w-[264px] ">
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
                    className={`block px-4 py-2 w-full ${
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
                    className={`block px-4 py-2 w-full ${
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
                    className={`block px-4 py-2 w-full ${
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
                    className={`block px-4 py-2 w-full ${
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
              <img
                src={link.imgURL}
                alt={link.label}
                className="w-6 h-6 mr-4"
              />
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
