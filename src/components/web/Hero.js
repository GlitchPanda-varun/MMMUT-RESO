"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import Button from '../ui/button'; // Replace with actual import
import { sideBarLinks } from '@/NavLinks';

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userName = 'User'; // Replace with actual user name

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    // Implement logout logic
  };

  return (
    <div className="sticky left-0 top-0 flex h-screen w-fit flex-col justify-between p-6 pt-28 max-sm:hidden lg:w-[264px]">
      <div className="flex flex-col gap-6">
      <Link
            href='/'
            className="flex items-center p-4 rounded-lg justify-start"
          >
            <img
              src='/icons/Home.svg'
              alt="Home"
              className="w-6 h-6 mr-4" // Adjust size as needed
            />
            Home
          </Link>
      <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center p-4 rounded-lg justify-start">
              <img
                src="/icons/Resources.svg" // Ensure the path is correct
                alt="Resources"
                className="w-6 h-6 mr-4"
              />
              Resources
            </button>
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
        {sideBarLinks.map((link) => (
          <Link
            href={link.route}
            key={link.label}
            className="flex items-center p-4 rounded-lg justify-start"
          >
            <img
              src={link.imgURL}
              alt={link.label}
              className="w-6 h-6 mr-4" // Adjust size as needed
            />
            {link.label}
          </Link>
        ))}
   
      </div>
    </div>
  );
};

export default Hero;
