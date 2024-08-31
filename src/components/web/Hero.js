"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Use `usePathname` for client-side routing
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import Button from "../ui/button"; // Replace with the actual import path
import { sideBarLinks } from "@/NavLinks";

const Sidebar = () => {
  const pathname = usePathname(); // Use `usePathname` to get the current path

  return (
    <div className="sticky left-0 top-0 flex h-screen w-fit flex-col justify-between p-6 pt-28 max-sm:hidden lg:w-[264px]">
      <div className="flex flex-col gap-6">
        {sideBarLinks.map((link) => {
          const isActive = pathname === link.route;

          return (
            <Link
              href={link.route}
              key={link.label}
              className={`flex items-center p-4 rounded-lg justify-start ${
                isActive ? "bg-blue-500 font-semibold" : "text-white-700"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

const MainLayout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar /> {/* Always visible sidebar */}
      <main className="flex-1 p-6">{children}</main> {/* Main content area */}
    </div>
  );
};

export default MainLayout;
