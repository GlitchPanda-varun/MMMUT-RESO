"use client";
import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { RingLoader } from "react-spinners";

export default function Pyqs() {
  const [course, setCourse] = useState("");
  const [session, setSession] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [type, setPaperType] = useState("");
  const [Pyqs, setPyqs] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setError(null);

    if (course && session && department && semester && type) {
      setLoading(true);
      const queryParams = new URLSearchParams({
        course,
        session,
        department,
        semester,
        type,
      }).toString();

      fetch(
        `https://server-erh7.onrender.com/api/v1/resources/pyq?${queryParams}`
      )
        .then((response) => {
          setLoading(false);
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          if (data && data.length > 0 && data[0].link) {
            setPyqs(data[0].link);
            setError(null);
          } else {
            setPyqs(null);
            setError("Data not available");
            toast.error("Previous year question papers not found");
          }
        })
        .catch((error) => {
          setLoading(false);
          console.error("Error fetching data:", error);
          setPyqs(null);
          setError("Google is not available");
          toast.error("Error fetching data");
        });
    }
  }, [course, session, department, semester, type]);

  const handleSelection = (setter) => (value) => {
    setter(value);
  };

  return (
    <>
      <div className="p-4 pt-12">
        <h1 className="mb-4 flex justify-center text-4xl font-extrabold gap-2 leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
          <span className="underline underline-offset-3 decoration-8 decoration-grey-900 dark:decoration-blue-900">
            PYQs
          </span>
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>{course || "Select your course"}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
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

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>{session || "Select your session"}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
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
              <Button>{department || "Select your branch"}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => handleSelection(setDepartment)("CSE")}
              >
                CSE
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setDepartment)("IT")}
              >
                IT
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setDepartment)("ECE")}
              >
                ECE
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setDepartment)("CHE")}
              >
                Chemical Engineering
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setDepartment)("CE")}
              >
                Civil Engineering
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setDepartment)("ME")}
              >
                ME
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>{semester || "Select semester"}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("1")}
              >
                Semester 1
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("2")}
              >
                Semester 2
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("3")}
              >
                Semester 3
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("4")}
              >
                Semester 4
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("5")}
              >
                Semester 5
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("6")}
              >
                Semester 6
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("7")}
              >
                Semester 7
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSelection(setSemester)("8")}
              >
                Semester 8
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>{type || "Select paper"}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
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

        {loading ? (
          <div className="flex justify-center items-center h-screen">
            <RingLoader color="#ffffff" />
          </div>
        ) : Pyqs ? (
          <div className="container mx-auto p-4 bg-black">
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <iframe
                src={Pyqs}
                className="w-full h-screen"
                frameBorder="0"
                scrolling="no"
                sandbox="allow-same-origin allow-scripts"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        ) : error ? (
          <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold text-center mb-4">Error</h1>
            <p className="text-center text-red-600">{error}</p>
            <div className="flex justify-center mt-4">
              <h3 class="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-4xl dark:text-white">
                This content maybe available on our App!!
              </h3>
            </div>
            <div className="flex justify-center mt-6">
              <a
                href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className=" bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105"
              >
                Download Samagra App
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
