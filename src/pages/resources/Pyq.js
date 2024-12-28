// pages/pyqs.js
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

export async function getServerSideProps() {
  const res = await fetch(
    `https://server-mmmut-xyz.vercel.app/api/v1/resources/pyq`
  );
  const data = await res.json();

  // Process data to get unique options
  const courses = [...new Set(data.map((item) => item.course).filter(Boolean))];
  const sessions = [
    ...new Set(data.map((item) => item.session).filter(Boolean)),
  ];
  const departments = [
    ...new Set(data.map((item) => item.department).filter(Boolean)),
  ];
  const semesters = [
    ...new Set(data.map((item) => item.semester).filter(Boolean)),
  ];

  // Pass only necessary data to the client
  return {
    props: {
      courses,
      sessions,
      departments,
      semesters,
    },
  };
}

export default function Pyqs({ courses, sessions, departments, semesters }) {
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

      // Fetching data without showing the raw JSON response
      fetch(
        `https://server-mmmut-xyz.vercel.app/api/v1/resources/pyq?${queryParams}`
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
          {/* Dropdowns for selecting options */}
          {/* ... (Dropdown code remains unchanged) ... */}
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
              <img
                src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
                alt="Error"
                className="w-68 h-56 bg-transparent"
              />
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
