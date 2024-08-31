"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuItem} from "@/components/ui/dropdown-menu";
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
    <>
     <div className="sticky left-0 top-0 flex h-screen w-fit flex-col justify-between p-6 pt-28 max-sm:hidden lg:w-[264px]">
        <div className="flex flex-col gap-6">
          {sideBarLinks.map((link) => {
            return (
              <Link
                href={link.route}
                key={link.label}
                className=
                  "flex items-center p-4 rounded-lg justify-start"
              >
                {link.label}
              </Link>
              
            );
          })}
        </div>
      </div>
    </>
    // <div className={`fixed inset-y-0 left-0 w-64 bg-black text-white transition-transform transform ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
    //   <div className="flex flex-col h-full">
    //     <div className="flex items-center justify-between h-16 px-4">
    //       <Link href="/">
    //         <img
    //           className="h-8 w-auto"
    //           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo8a0pFQkQRGh4uGchAmzc4LPW7-KzK5IjKg&s"
    //           alt="Logo"
    //         />
    //       </Link>
    //       <button
    //         onClick={toggleSidebar}
    //         className="text-white hover:text-gray-400"
    //       >
    //         <svg
    //           xmlns="http://www.w3.org/2000/svg"
    //           fill="none"
    //           viewBox="0 0 24 24"
    //           stroke="currentColor"
    //           className="w-6 h-6"
    //         >
    //           <path
    //             strokeLinecap="round"
    //             strokeLinejoin="round"
    //             strokeWidth="2"
    //             d="M6 18L18 6M6 6l12 12"
    //           />
    //         </svg>
    //       </button>
    //     </div>
    //     <nav className="mt-4 flex-grow px-4 space-y-1">
    //       <Link href="/">
    //         <p className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Home</p>
    //       </Link>
    //       <Link href="/jobs">
    //         <p className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Jobs</p>
    //       </Link>
          
    //       <DropdownMenu>
    //         <DropdownMenuTrigger asChild>
    //           <button className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">
    //             Resources
    //           </button>
    //         </DropdownMenuTrigger>
    //         <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg mt-2">
    //           <DropdownMenuLabel>Resources</DropdownMenuLabel>
    //           <DropdownMenuSeparator />
    //           <DropdownMenuItem>
    //             <Link href="/pyqs">
    //               <p className="block px-4 py-2">PYQs</p>
    //             </Link>
    //           </DropdownMenuItem>
    //           <DropdownMenuItem>
    //             <Link href="/syllabus">
    //               <p className="block px-4 py-2">Syllabus</p>
    //             </Link>
    //           </DropdownMenuItem>
    //           <DropdownMenuItem>
    //             <Link href="/notes">
    //               <p className="block px-4 py-2">Notes</p>
    //             </Link>
    //           </DropdownMenuItem>
    //           <DropdownMenuItem>
    //             <Link href="/assignments">
    //               <p className="block px-4 py-2">Assignments</p>
    //             </Link>
    //           </DropdownMenuItem>
    //         </DropdownMenuContent>
    //       </DropdownMenu>
    //       <Link href="/cutoff">
    //         <p className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Cutoff</p>
    //       </Link>
    //       <Link href="/placement/stats">
    //         <p className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Placement</p>
    //       </Link>
    //       <Link href="/notices">
    //         <p className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Notices</p>
    //       </Link>
    //     </nav>
    //     <div className="px-4 py-4">
    //       {isLoggedIn ? (
    //         <div className="flex flex-col space-y-4">
    //           <DropdownMenu>
    //             <DropdownMenuTrigger asChild>
    //               <button className="w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">
    //                 {userName}
    //               </button>
    //             </DropdownMenuTrigger>
    //             <DropdownMenuContent className="bg-black text-white rounded-md shadow-lg mt-2">
    //               <DropdownMenuLabel>Quick Access</DropdownMenuLabel>
    //               <DropdownMenuSeparator />
    //               <DropdownMenuItem>
    //                 <Link href="/user/Profile">
    //                   <p className="block px-4 py-2">Profile</p>
    //                 </Link>
    //               </DropdownMenuItem>
    //               <DropdownMenuItem>
    //                 <Button onClick={handleLogout} className="block px-4 py-2">
    //                   Logout
    //                 </Button>
    //               </DropdownMenuItem>
    //             </DropdownMenuContent>
    //           </DropdownMenu>
    //         </div>
    //       ) : (
    //         <button className="w-full bg-transparent border border-white hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded">
    //           <Link href="/auth/Login">Login</Link>
    //         </button>
    //       )}
    //     </div>
    //   </div>
    // </div>
  );
};

export default Hero;
