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
      {/* Hero Section with enhanced styling */}
      <div className="max-w-7xl mx-auto text-center mb-12 space-y-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 mb-4 animate-gradient">
          Previous Year Questions
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">
          Access past exam papers to enhance your preparation journey
        </p>
      </div>

      {/* Filters Card with glass morphism effect */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-filter backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {/* Course Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                  {course || "Select Course"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50">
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
                    <Button className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                      {department || "Select Branch"}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50">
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
                  <Button className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                    {department || "Select Subject"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50">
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
                <Button className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                  {session || "Select Session"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50">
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
                <Button className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                  {semester || "Select Semester"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50">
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
                <Button className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                  {type || "Select Paper"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-xl rounded-xl border border-gray-200/50 dark:border-gray-700/50">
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

      {/* Content Section with improved states */}
      <div className="max-w-6xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
            <RingLoader color="#3B82F6" size={60} />
            <p className="mt-6 text-gray-600 dark:text-gray-300 text-lg font-medium animate-pulse">
              Loading papers...
            </p>
          </div>
        ) : Pyqs ? (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
            <iframe
              src={Pyqs}
              className="w-full h-[8vh] md:h-[800px]"
              frameBorder="0"
              scrolling="no"
              sandbox="allow-same-origin allow-scripts"
              allowFullScreen
            ></iframe>
          </div>
        ) : error ? (
          <div className="text-center py-12 px-4">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto border border-gray-200/50 dark:border-gray-700/50 transform hover:scale-[1.02] transition-all duration-300">
              <h2 className="text-2xl font-bold text-red-600 mb-4">{error}</h2>
              <p className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-8">
                This content may be available on our App!
              </p>
              <a
                href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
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
          <div className="text-center py-12">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto border border-gray-200/50 dark:border-gray-700/50">
              <h2 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Select filters above to view Previous Year Questions
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
