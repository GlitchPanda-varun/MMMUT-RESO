'use client';

import { useState, useEffect } from 'react';

export default function Pyqs() {
  const [course, setCourse] = useState('');
  const [session, setSession] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [type, setPaperType] = useState('');
  const [Pyqs, setPyqs] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset error state when any field changes
    setError(null);

    // Trigger the API call only if all fields are selected
    if (course && session && department && semester && type) {
      const queryParams = new URLSearchParams({
        course,
        session,
        department,
        semester,
        type,
      }).toString();

      // Fetch the data from the API using GET request
      fetch(`https://server-erh7.onrender.com/api/v1/resources/pyq?${queryParams}`)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then((data) => {
          if (data && data.length > 0 && data[0].link) {
            setPyqs(data[0].link);
            setError(null);
          } else {
            setPyqs(null);
            setError('Data not available');
          }
        })
        .catch((error) => {
          console.error('Error fetching data:', error);
          setPyqs(null);
          setError('Google is not available');
        });
    }
  }, [course, session, department, semester, type]);

  return (
    <div className="p-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-gray-100 rounded-lg">
        <div className="inline-block w-full md:w-auto">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="course">
            Select your course
          </label>
          <select
            id="course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="block w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select your course</option>
            <option value="Btech">BTECH</option>
            <option value="MCA">MCA</option>
            <option value="BPharma">BPharma</option>
            <option value="BBA">BBA</option>
            <option value="MBA">MBA</option>
            <option value="MTech">MTech</option>
          </select>
        </div>

        <div className="inline-block w-full md:w-auto">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="session">
            Select your session
          </label>
          <select
            id="session"
            value={session}
            onChange={(e) => setSession(e.target.value)}
            className="block w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select your session</option>
            <option value="2021-2025">2021-2025</option>
            <option value="2022-2026">2022-2026</option>
          </select>
        </div>

        <div className="inline-block w-full md:w-auto">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="branch">
            Select your branch
          </label>
          <select
            id="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="block w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select your branch</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="CHE">Chemical Engneering</option>
            <option value="CE">Civil Engneering</option>
            <option value="ME">ME</option>
          </select>
        </div>

        <div className="inline-block w-full md:w-auto">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="semester">
            Select semester
          </label>
          <select
            id="semester"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="block w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select semester</option>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
            <option value="7">Semester 7</option>
            <option value="8">Semester 8</option>
          </select>
        </div>

        <div className="inline-block w-full md:w-auto">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="paper">
            Select paper
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setPaperType(e.target.value)}
            className="block w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="">Select paper</option>
            <option value="MINOR-1">MINOR-1</option>
            <option value="MINOR-2">MINOR-2</option>
            <option value="MAJOR">MAJOR</option>
          </select>
        </div>
      </div>

      {Pyqs ? (
        <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold text-center mb-4">Pyqs</h1>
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
        </div>
      ) : null}
    </div>
  );
}









