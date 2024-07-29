"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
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
                        <p className="block px-4 py-2 hover:bg-gray-700">
                          PYQs
                        </p>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link href="/syllabus">
                        <p className="block px-4 py-2 hover:bg-gray-700">
                          SYLLABUS
                        </p>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Link href="/cutoff">
                  <p className="hover:text-gray-300">Cutoff</p>
                </Link>
                <Link href="/placement">
                  <p className="hover:text-gray-300">Placement</p>
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              SAMAGRA
            </button>
            <button className="ml-4 bg-transparent border border-white hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
              Login
            </button>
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
          <Link href="/resources">
            <p className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700">
              Resources
            </p>
          </Link>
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
          <button className="w-full mt-2 bg-transparent border border-white hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
