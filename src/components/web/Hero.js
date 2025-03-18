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
import {
  Home,
  Library,
  Users,
  ChevronRight,
  FileQuestion,
  BookOpen,
  FileText,
  ClipboardList,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const Hero = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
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
    `flex items-center p-3 rounded-lg justify-start w-full transition-all duration-200 ${pathname === linkPath
      ? "bg-blue-500/10 text-blue-600 dark:text-blue-500 font-medium"
      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
    }`;

  return (
    <div className="border-r border-gray-200 dark:border-gray-800 touch-manipulation relative">
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute right-0 top-12 transform translate-x-1/2 z-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hidden sm:block"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <PanelLeftOpen className="w-4 h-4 stroke-[1.5]" />
        ) : (
          <PanelLeftClose className="w-4 h-4 stroke-[1.5]" />
        )}
      </button>

      <div className={`sticky left-0 top-0 flex h-screen flex-col justify-between p-4 pt-20 max-sm:hidden transition-all duration-300 z-10 ${isCollapsed ? "w-[80px]" : "w-fit lg:w-[280px]"
        }`}>
        <div className="flex flex-col gap-2">
          <Link href="/" className={getLinkClasses("/")}>
            <Home className="w-5 h-5 mr-3 stroke-[1.5]" />
            <span className={`${isCollapsed ? "hidden" : "block"}`}>Home</span>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className={`flex items-center p-3 rounded-lg justify-start w-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200`}>
                <Library className="w-5 h-5 mr-3 stroke-[1.5]" />
                <span className={`${isCollapsed ? "hidden" : "block"}`}>Resources</span>
                <ChevronRight className={`w-4 h-4 transition-transform duration-200 group-data-[state=open]:rotate-90 ${isCollapsed ? "hidden" : "ml-auto"
                  }`} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="min-w-[220px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg"
              side={isCollapsed ? "right" : "bottom"}
            >
              <DropdownMenuLabel className="text-sm font-medium">Resources</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="focus:bg-blue-50 dark:focus:bg-blue-950">
                <Link href="/pyqs" className="flex items-center w-full">
                  <FileQuestion className="w-4 h-4 mr-2 stroke-[1.5]" />
                  <span className={pathname === "/pyqs" ? "text-blue-600 dark:text-blue-500" : ""}>
                    PYQs
                  </span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="focus:bg-blue-50 dark:focus:bg-blue-950">
                <Link href="/syllabus" className="flex items-center w-full">
                  <BookOpen className="w-4 h-4 mr-2 stroke-[1.5]" />
                  <span className={pathname === "/syllabus" ? "text-blue-600 dark:text-blue-500" : ""}>
                    Syllabus
                  </span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="focus:bg-blue-50 dark:focus:bg-blue-950">
                <Link href="/notes" className="flex items-center w-full">
                  <FileText className="w-4 h-4 mr-2 stroke-[1.5]" />
                  <span className={pathname === "/notes" ? "text-blue-600 dark:text-blue-500" : ""}>
                    Notes
                  </span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="focus:bg-blue-50 dark:focus:bg-blue-950">
                <Link href="/assignments" className="flex items-center w-full">
                  <ClipboardList className="w-4 h-4 mr-2 stroke-[1.5]" />
                  <span className={pathname === "/assignments" ? "text-blue-600 dark:text-blue-500" : ""}>
                    Assignments
                  </span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {sideBarLinks.map((link) => (
            <Link
              href={link.route}
              key={link.label}
              className={getLinkClasses(link.route)}
              title={isCollapsed ? link.label : ""}
            >
              {link.icon && (
                <link.icon className="w-5 h-5 mr-3 stroke-[1.5]" />
              )}
              <span className={`${isCollapsed ? "hidden" : "block"}`}>
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
