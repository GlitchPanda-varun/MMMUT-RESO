'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NotesSection() {
  const router = useRouter();

  // Check for authentication on component mount
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn || isLoggedIn === 'false') {
      router.push('/auth/Login'); // Redirect to the login page
    }
  }, [router]);

  // Retrieve user data from local storage (branch and session will not be used here)
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const branch = user.department; 
  const session = user.session; 
  const course = user.course;
  const semester = user.semester; 
  console.log(branch,session,course,semester);

  const notes = [
    {
      id: 1,
      branch: 'CSE',
      session: '2023-2024',
      course: 'B.Tech',
      semester: '6',
      title: 'Lecture Notes 1',
      description: 'Summary of Lecture 1.',
      details: 'Detailed information about Lecture Notes 1.',
      subject: 'Mathematics',
      googleDriveLink: 'https://drive.google.com/file/d/1kvnAwL9dUCkseQA3sc3Gwn51HvOyX8QX/preview',
    },
    {
      id: 2,
      branch: 'CSE',
      session: '2023-2024',
      course: 'B.Tech',
      semester: '6',
      title: 'Lecture Notes 2',
      description: 'Summary of Lecture 2.',
      details: 'Detailed information about Lecture Notes 2.',
      subject: 'Physics',
      googleDriveLink: 'https://drive.google.com/file/d/2B3C4D5E6F7G8H9/preview',
    },
  ];

  const [selectedNote, setSelectedNote] = useState(null);

  const handleViewNote = (note) => {
    setSelectedNote(note);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#240046] to-[#10002B] text-white p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Notes</h1>

      <div className="flex flex-col lg:flex-row flex-1 gap-4">
        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col max-h-[88vh] overflow-hidden">
          <div className="p-4 flex-1 overflow-auto">
            <div className="mb-6">
              <h2 className="text-xl font-bold">All Notes</h2>
            </div>

            <div className="flex flex-col gap-4">
              {notes.length > 0 ? (
                notes.map((note) => (
                  <div
                    key={note.id}
                    className="bg-[#240046] border border-[#4B0082] shadow-lg rounded-lg p-4 cursor-pointer hover:bg-[#4B0082]"
                    onClick={() => handleViewNote(note)}
                  >
                    <h2 className="text-lg font-bold mb-2 text-white">
                      {note.title}
                    </h2>
                    <p className="text-sm mb-1 text-white">{note.description}</p>
                    <p className="text-sm text-white">Subject: {note.subject}</p>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400">
                  No notes available.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col">
          <div className="flex-1 p-4 lg:p-6 relative">
            {selectedNote ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">
                    {selectedNote.title}
                  </h2>
                </div>
                <p className="mb-4">{selectedNote.details}</p>
                <div className="relative w-full h-[70vh]">
                  <iframe
                    src={selectedNote.googleDriveLink}
                    className="absolute inset-0 w-full h-full border-0"
                    title={selectedNote.title}
                    allow="fullscreen"
                  ></iframe>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-400">
                Select a note to view details.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
