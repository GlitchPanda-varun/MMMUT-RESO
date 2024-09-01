'use client'
import React, { useState, useEffect } from 'react';

export default function AssignmentSection() {
  const assignments = [
    {
      id: 1,
      branch: 'CSE',
      title: 'Assignment 1',
      description: 'Description for Assignment 1.',
      deadline: 'Tue Jun 16 2024',
      status: 'Submitted',
      details: 'Detailed information about Assignment 1.',
      googleDriveLink: 'https://drive.google.com/file/d/1kvnAwL9dUCkseQA3sc3Gwn51HvOyX8QX/preview',
    },
    {
      id: 2,
      branch: 'CSE',
      title: 'Assignment 2',
      description: 'Description for Assignment 2.',
      deadline: 'Tue Jun 16 2024',
      status: 'Not Submitted',
      details: 'Detailed information about Assignment 2.',
      googleDriveLink: 'https://drive.google.com/file/d/2B3C4D5E6F7G8H9/preview',
    },
    {
      id: 1,
      branch: 'CSE',
      title: 'Assignment 1',
      description: 'Description for Assignment 1.',
      deadline: 'Tue Jun 16 2024',
      status: 'Submitted',
      details: 'Detailed information about Assignment 1.',
      googleDriveLink: 'https://drive.google.com/file/d/1kvnAwL9dUCkseQA3sc3Gwn51HvOyX8QX/preview',
    },
    {
      id: 2,
      branch: 'CSE',
      title: 'Assignment 2',
      description: 'Description for Assignment 2.',
      deadline: 'Tue Jun 16 2024',
      status: 'Not Submitted',
      details: 'Detailed information about Assignment 2.',
      googleDriveLink: 'https://drive.google.com/file/d/2B3C4D5E6F7G8H9/preview',
    },
    {
      id: 1,
      branch: 'CSE',
      title: 'Assignment 1',
      description: 'Description for Assignment 1.',
      deadline: 'Tue Jun 16 2024',
      status: 'Submitted',
      details: 'Detailed information about Assignment 1.',
      googleDriveLink: 'https://drive.google.com/file/d/1kvnAwL9dUCkseQA3sc3Gwn51HvOyX8QX/preview',
    },
    {
      id: 2,
      branch: 'CSE',
      title: 'Assignment 2',
      description: 'Description for Assignment 2.',
      deadline: 'Tue Jun 16 2024',
      status: 'Not Submitted',
      details: 'Detailed information about Assignment 2.',
      googleDriveLink: 'https://drive.google.com/file/d/2B3C4D5E6F7G8H9/preview',
    },
    
  ];

  const branches = [...new Set(assignments.map((a) => a.branch))]; 

  const [selectedBranch, setSelectedBranch] = useState('');
  const [filteredAssignments, setFilteredAssignments] = useState(assignments);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    setFilteredAssignments(
      assignments.filter(
        (assignment) => !selectedBranch || assignment.branch === selectedBranch
      )
    );
  }, [selectedBranch]);

  const handleBranchChange = (e) => {
    setSelectedBranch(e.target.value);
  };

  const handleViewAssignment = (assignment) => {
    setSelectedAssignment(assignment);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-r from-[#21153a] via-[#110034] to-[#09001E] text-white p-4 pt-12">
      <h1 className="text-3xl font-bold  text-center mb-8">Assignments</h1>

      <div className="flex flex-col lg:flex-row flex-1 gap-4">
    
        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col max-h-[88vh] overflow-hidden">
          <div className="p-4 flex-1 overflow-auto">

            <div className="mb-5 flex justify-between gap-1 items-center">
              <h2 className="text-[14px] md:text-lg text-nowrap  font-bold">All Assignments</h2>
              <select
                value={selectedBranch}
                onChange={handleBranchChange}
                className="p-2 border border-gray-700 bg-gradient-to-r text-[14px] md:text-lg text-nowrap  from-[#21153a] via-[#110034] to-[#09001E] text-white rounded-md"
              >
                <option value="">Select Branch</option>
                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

        
            <div className="flex flex-col gap-4">
              {filteredAssignments.length > 0 ? (
                filteredAssignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="bg-[#240046] p-2 rounded-md border bg-gradient-to-r from-[#21153a] via-[#110034] to-[#09001E] hover:bg-[#4B0082]"
                    onClick={() => handleViewAssignment(assignment)}
                  >
                    <h2 className="text-[12px] md:text-lg font-bold mb-2 text-white">
                      {assignment.title}
                    </h2>
                    <p className="text-sm mb-1 text-white">{assignment.description}</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white">{`Deadline: ${assignment.deadline}`}</span>
                      <span className={`font-bold text-nowrap p-1 ${assignment.status === 'Submitted' ? 'text-green-500' : 'text-red-500'}`}>
                        {assignment.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400">
                  No assignments found for the selected branch.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 border border-gray-700 rounded-lg bg-gradient-to-r from-[#21153a] via-[#110034] to-[#09001E] flex flex-col">
          <div className="flex-1  p-4 ">
            {selectedAssignment ? (
              <>
                <div className="flex flex-col p-2 md:flex-row justify-between text-[14px] md:text-lg text-nowrap gap-2 items-center ">
                  <h2 className="text-xl font-bold text-white">
                    {selectedAssignment.title}
                  </h2>
                  <button className=" text-[12px]  p-2 md:text-lg text-nowrap min-w-32 bg-red-600 text-white rounded hover:bg-red-500">
                    View Attachments
                  </button>
                </div>
                <p className="mb-4">{selectedAssignment.details}</p>
                <div className="relative w-full h-[70vh]">
                  <iframe
                    src={selectedAssignment.googleDriveLink}
                    className="absolute inset-0 w-full h-full border-0"
                    title={selectedAssignment.title}
                    allow="fullscreen"
                  ></iframe>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-400">
                Select an assignment to view details.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}