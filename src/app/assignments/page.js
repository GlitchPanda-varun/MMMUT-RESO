"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { RingLoader } from "react-spinners";

export default function AssignmentSection() {
  const predefinedBranches = ["CSE", "ECE", "EE", "IT", "CH", "CE", "ME"];

  const [assignments, setAssignments] = useState([]);
  const [branches, setBranches] = useState(predefinedBranches);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [filteredAssignments, setFilteredAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [loading, setLoading] = useState(false); // Start with false

  const fetchAssignments = async (branch) => {
    setLoading(true); // Start loading
    const userString = localStorage.getItem("user");
    if (userString) {
      const user = JSON.parse(userString);
      try {
        const response = await axios.get(
          `https://backend.mmmut.xyz/api/assignment/get-student-assignments/${user._id}`,
          {
            headers: {
              "Content-Type": "application/json",
              token: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        const data = response.data.data;
        setAssignments(data);
        setFilteredAssignments(
          data.filter((assignment) => assignment.branch === branch)
        );
      } catch (error) {
        console.error("Error fetching assignments:", error);
      } finally {
        setLoading(false); // Stop loading
      }
    } else {
      console.error("User data not found.");
      setLoading(false); // Stop loading
    }
  };

  useEffect(() => {
    setFilteredAssignments(
      assignments.filter((assignment) =>
        selectedBranch ? assignment.branch === selectedBranch : true
      )
    );
  }, [selectedBranch, assignments]);

  const handleBranchChange = (e) => {
    const branch = e.target.value;
    setSelectedBranch(branch);
    if (branch) {
      fetchAssignments(branch); // Fetch assignments based on selected branch
    } else {
      setFilteredAssignments([]);
      setAssignments([]);
    }
  };

  const handleViewAssignment = (assignment) => {
    setSelectedAssignment(assignment);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#240046] to-[#10002B] text-white p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Assignments</h1>

      <div className="flex flex-col lg:flex-row flex-1 gap-4">
        {/* Assignments List */}
        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col max-h-[88vh] overflow-hidden">
          <div className="p-4 flex-1 overflow-auto">
            <div className="mb-6 flex flex-col lg:flex-row justify-between items-center">
              <h2 className="text-xl font-bold mb-4 lg:mb-0">
                All Assignments
              </h2>
              <div className="flex gap-4">
                <select
                  value={selectedBranch}
                  onChange={handleBranchChange}
                  className="p-2 border border-gray-700 bg-[#10002B] text-white rounded-md"
                >
                  <option value="">Select Branch</option>
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Assignments Cards */}
            {loading ? (
              <div className="flex justify-center items-center h-full">
                <RingLoader color="#ffffff" loading={loading} size={60} />
              </div>
            ) : filteredAssignments.length > 0 ? (
              filteredAssignments.map((assignment) => (
                <div
                  key={assignment._id}
                  className="bg-[#240046] border border-[#4B0082] shadow-lg rounded-lg p-4 cursor-pointer hover:bg-[#4B0082]"
                  onClick={() => handleViewAssignment(assignment)}
                >
                  <h2 className="text-lg font-bold mb-2 text-white">
                    {assignment.title}
                  </h2>
                  <p className="text-sm mb-1 text-white">
                    {assignment.description}
                  </p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white">{`Deadline: ${new Date(
                      assignment.deadline
                    ).toDateString()}`}</span>
                    <span
                      className={`font-bold ${
                        assignment.status === "Submitted"
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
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

        {/* Assignment Details */}
        <div className="flex-1 border border-gray-700 rounded-lg bg-[#240046] flex flex-col">
          <div className="flex-1 p-4 lg:p-6 relative">
            {selectedAssignment ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">
                    {selectedAssignment.title}
                  </h2>
                  <button className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500">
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
