"use client";
import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { toast } from "react-toastify";
import { Button } from "../../components/ui/button";
import { RingLoader } from "react-spinners";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Filter, X } from "lucide-react";

export default function Pyqs() {
  const router = useRouter();
  const [course, setCourse] = useState("");
  const [session, setSession] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [type, setPaperType] = useState("");
  const [Pyqs, setPyqs] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn || isLoggedIn === "false") {
      router.replace("/auth/Login");
    }
  }, [router]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setError(null);

    if (
      course &&
      session &&
      semester &&
      type &&
      (course === "MCA" || course === "BPharma" || department)
    ) {
      setLoading(true);
      const queryParams = new URLSearchParams({
        course,
        session,
        department,
        semester,
        type,
      }).toString();

      axios
        .get(
          `https://server-erh7.onrender.com/api/v1/resources/pyq?${queryParams}`,
          {
            headers: {
              authorization: `Bearer ${token}`,
            },
          }
        )
        .then((response) => {
          setLoading(false);

          // Check for status code directly, assuming 200 is the success code
          if (response.status === 200) {
            const data = response.data;

            if (data && data.length > 0 && data[0].link) {
              setPyqs(data[0].link);
              setError(null);
            } else {
              setPyqs(null);
              setError("Data not available");
              toast.error("Previous year question papers not found");
            }
          } else {
            throw new Error(`Unexpected status code: ${response.status}`);
          }
        })
        .catch((error) => {
          setLoading(false);
          console.error("Error fetching data:", error);
          setPyqs(null);
          setError("Error fetching data");
          toast.error("Error fetching data");
        });
    }
  }, [course, session, department, semester, type]);

  useEffect(() => {
    if (
      course &&
      session &&
      semester &&
      type &&
      (course === "MCA" || course === "BPharma" || department)
    ) {
      // Hide filters after a short delay to let user see their final selection
      setTimeout(() => {
        setShowFilters(false);
      }, 500);
    }
  }, [course, session, department, semester, type]);

  const handleSelection = (setter) => (value) => {
    setter(value);
  };

  const departmentOptions = {
    Btech: ["CSE", "IT", "ECE", "CHE", "CE", "ME"],
    MTech: ["CSE", "ECE", "ME"],
  };

  const subjectOptionsBBA = ["Marketing", "Finance", "HR", "Operations"];

  const semesterOptions = {
    Btech: ["1", "2", "3", "4", "5", "6", "7", "8"],
    MTech: ["1", "2", "3", "4"],
    BBA: ["1", "2", "3", "4", "5", "6"],
    MCA: ["1", "2", "3", "4"],
    BPharma: ["1", "2", "3", "4"],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-8 space-y-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 mb-4 animate-gradient">
          Previous Year Questions
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg font-medium max-w-2xl mx-auto">
          Access past exam papers to enhance your preparation journey
        </p>
      </div>

      {/* Modified Filter Toggle Button to show selected filters count */}
      <div className="max-w-6xl mx-auto mb-6">
        <Button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
        >
          {showFilters ? (
            <>
              <X size={20} /> Hide Filters
            </>
          ) : (
            <>
              <Filter size={20} />
              {course ? (
                <span>
                  Selected:{" "}
                  {[course, department, `Sem ${semester}`, type]
                    .filter(Boolean)
                    .join(" | ")}
                </span>
              ) : (
                "Show Filters"
              )}
            </>
          )}
        </Button>
      </div>

      {/* Filters Card with animation */}
      <div
        className={`max-w-6xl mx-auto mb-8 transition-all duration-300 ease-in-out ${
          showFilters
            ? "opacity-100 transform translate-y-0"
            : "opacity-0 transform -translate-y-4 hidden"
        }`}
      >
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-filter backdrop-blur-xl rounded-3xl shadow-2xl p-4 md:p-8 border border-gray-200/50 dark:border-gray-700/50">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6">
            {/* Course Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-full text-sm md:text-base bg-gradient-to-r from-blue-500 to-indigo-600">
                  {course || "Course"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 md:w-56">
                <DropdownMenuItem
                  onClick={() => handleSelection(setCourse)("Btech")}
                >
                  BTECH
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setCourse)("MCA")}
                >
                  MCA
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setCourse)("BPharma")}
                >
                  BPharma
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setCourse)("BBA")}
                >
                  BBA
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setCourse)("MBA")}
                >
                  MBA
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setCourse)("MTech")}
                >
                  MTech
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {course !== "BBA" &&
              course !== "MBA" &&
              course !== "MCA" &&
              course !== "BPharma" && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="w-full text-sm md:text-base bg-gradient-to-r from-blue-500 to-indigo-600">
                      {department || "Branch"}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-48 md:w-56">
                    {departmentOptions[course]?.map((dept) => (
                      <DropdownMenuItem
                        key={dept}
                        onClick={() => handleSelection(setDepartment)(dept)}
                      >
                        {dept}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

            {course === "BBA" && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="w-full text-sm md:text-base bg-gradient-to-r from-blue-500 to-indigo-600">
                    {department || "Subject"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 md:w-56">
                  {subjectOptionsBBA.map((subject) => (
                    <DropdownMenuItem
                      key={subject}
                      onClick={() => handleSelection(setDepartment)(subject)}
                    >
                      {subject}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-full text-sm md:text-base bg-gradient-to-r from-blue-500 to-indigo-600">
                  {session || "Session"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 md:w-56">
                <DropdownMenuItem
                  onClick={() => handleSelection(setSession)("2021-2025")}
                >
                  2021-2025
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setSession)("2022-2026")}
                >
                  2022-2026
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-full text-sm md:text-base bg-gradient-to-r from-blue-500 to-indigo-600">
                  {semester || "Semester"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 md:w-56">
                {semesterOptions[course]?.map((sem) => (
                  <DropdownMenuItem
                    key={sem}
                    onClick={() => handleSelection(setSemester)(sem)}
                  >
                    Semester {sem}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-full text-sm md:text-base bg-gradient-to-r from-blue-500 to-indigo-600">
                  {type || "Paper"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 md:w-56">
                <DropdownMenuItem
                  onClick={() => handleSelection(setPaperType)("MINOR-1")}
                >
                  MINOR-1
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setPaperType)("MINOR-2")}
                >
                  MINOR-2
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleSelection(setPaperType)("MAJOR")}
                >
                  MAJOR
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Content Section with improved responsive layout */}
      <div className="max-w-6xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px] bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-4 md:p-8">
            <RingLoader color="#3B82F6" size={50} />
            <p className="mt-4 text-gray-600 dark:text-gray-300 text-base md:text-lg font-medium animate-pulse">
              Loading papers...
            </p>
          </div>
        ) : Pyqs ? (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
            <iframe
              src={Pyqs}
              className="w-full h-screen md:h-[600px] lg:h-[800px]"
              frameBorder="0"
              scrolling="no"
              sandbox="allow-same-origin allow-scripts"
              allowFullScreen
            ></iframe>
          </div>
        ) : error ? (
          <div className="text-center py-8 md:py-12 px-4">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 max-w-2xl mx-auto">
              <h2 className="text-xl md:text-2xl font-bold text-red-600 mb-4">
                {error}
              </h2>
              <p className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 md:mb-8">
                This content may be available on our App!
              </p>
              <a
                href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl"
              >
                Download Samagra App
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-2 animate-bounce"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 md:py-12">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 max-w-2xl mx-auto">
              <h2 className="text-lg md:text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Click the filter button above to start viewing Previous Year
                Questions
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
