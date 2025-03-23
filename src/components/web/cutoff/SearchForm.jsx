import { useEffect, useState } from "react";
import { FaSearch, FaSpinner, FaExclamationCircle } from "react-icons/fa";

const SearchForm = ({
  session,
  setSession,
  course,
  setCourse,
  round,
  setRound,
  category,
  setCategory,
  branch,
  setBranch,
  quota,
  setQuota,
  handleFetchData,
}) => {
  const [loading, setLoading] = useState({
    courses: false,
    branches: false,
    rounds: false,
    categories: false,
    quotas: false,
  });

  const [options, setOptions] = useState({
    sessionOptions: ["2024-2025", "2023-2024"],
    courseOptions: [],
    branchOptions: [],
    roundOptions: [],
    categoryOptions: [],
    quotaOptions: [],
  });

  // Custom Select Component with enhanced UI
  const SelectField = ({
    label,
    value,
    onChange,
    options = [],
    isLoading = false,
    isDisabled = false,
    placeholder = "",
    required = true,
  }) => (
    <div className="relative">
      <label className="flex items-center justify-between text-sm font-medium text-gray-300 mb-2">
        <span className="flex items-center gap-2">
          {label}
          {required && <span className="text-red-500">*</span>}
        </span>
        {isLoading && (
          <span className="flex items-center gap-1 text-primary text-xs">
            <FaSpinner className="animate-spin" />
            Loading...
          </span>
        )}
      </label>
      <div className="relative group">
        <select
          value={value}
          onChange={onChange}
          disabled={isDisabled || isLoading}
          className={`
            w-full px-4 py-3 rounded-lg
            bg-[#1F2937] border border-gray-700
            text-gray-200 text-sm
            focus:ring-2 focus:ring-primary focus:border-transparent
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200
            hover:border-gray-600
            appearance-none
            ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
          `}
        >
          <option value="">{placeholder || `Select ${label}`}</option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="py-2">
              {opt}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400 group-hover:text-gray-300 transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
        {isDisabled && (
          <div className="absolute inset-0 bg-gray-900/10 rounded-lg flex items-center justify-center">
            <div className="bg-gray-800 px-3 py-1 rounded-full text-xs text-gray-400 flex items-center gap-1">
              <FaExclamationCircle />
              Complete previous selections
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Fetch course options
  useEffect(() => {
    const fetchCourseOptions = async () => {
      if (!session) return;
      setLoading((prev) => ({ ...prev, courses: true }));
      try {
        const response = await fetch(
          `https://personal-reso-server.vercel.app/api/v1/cutoff/filtered?session=${session}`
        );
        if (!response.ok) throw new Error("Failed to fetch courses");
        const data = await response.json();
        setOptions((prev) => ({ ...prev, courseOptions: data || [] }));
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading((prev) => ({ ...prev, courses: false }));
      }
    };

    if (session) {
      fetchCourseOptions();
      setCourse("");
      setBranch("");
      setRound("");
      setCategory("");
      setQuota("");
    }
  }, [session]);

  // Fetch branch options
  useEffect(() => {
    const fetchBranchOptions = async () => {
      if (!session || !course) return;
      setLoading((prev) => ({ ...prev, branches: true }));
      try {
        const response = await fetch(
          `https://personal-reso-server.vercel.app/api/v1/cutoff/filtered?session=${session}&course=${course}`
        );
        if (!response.ok) throw new Error("Failed to fetch branches");
        const data = await response.json();
        setOptions((prev) => ({ ...prev, branchOptions: data || [] }));
      } catch (error) {
        console.error("Error fetching branches:", error);
      } finally {
        setLoading((prev) => ({ ...prev, branches: false }));
      }
    };

    if (course) {
      fetchBranchOptions();
      setBranch("");
      setRound("");
      setCategory("");
      setQuota("");
    }
  }, [session, course]);

  // Fetch round options
  useEffect(() => {
    const fetchRoundOptions = async () => {
      if (!session || !course || !branch) return;
      setLoading((prev) => ({ ...prev, rounds: true }));
      try {
        const response = await fetch(
          `https://personal-reso-server.vercel.app/api/v1/cutoff/filtered?session=${session}&course=${course}&branch=${branch}`
        );
        if (!response.ok) throw new Error("Failed to fetch rounds");
        const data = await response.json();
        setOptions((prev) => ({ ...prev, roundOptions: data || [] }));
      } catch (error) {
        console.error("Error fetching rounds:", error);
      } finally {
        setLoading((prev) => ({ ...prev, rounds: false }));
      }
    };

    if (branch) {
      fetchRoundOptions();
      setRound("");
      setCategory("");
      setQuota("");
    }
  }, [session, course, branch]);

  // Fetch category options
  useEffect(() => {
    const fetchCategoryOptions = async () => {
      if (!session || !course || !branch || !round) return;
      setLoading((prev) => ({ ...prev, categories: true }));
      try {
        const response = await fetch(
          `https://personal-reso-server.vercel.app/api/v1/cutoff/filtered?session=${session}&course=${course}&branch=${branch}&Round=${round}`
        );
        if (!response.ok) throw new Error("Failed to fetch categories");
        const data = await response.json();
        setOptions((prev) => ({ ...prev, categoryOptions: data || [] }));
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading((prev) => ({ ...prev, categories: false }));
      }
    };

    if (round) {
      fetchCategoryOptions();
      setCategory("");
      setQuota("");
    }
  }, [session, course, branch, round]);

  // Fetch quota options
  useEffect(() => {
    const fetchQuotaOptions = async () => {
      if (!session || !course || !branch || !round || !category) return;
      setLoading((prev) => ({ ...prev, quotas: true }));
      try {
        const response = await fetch(
          `https://personal-reso-server.vercel.app/api/v1/cutoff/filtered?session=${session}&course=${course}&branch=${branch}&Round=${round}&Category=${category}`
        );
        if (!response.ok) throw new Error("Failed to fetch quotas");
        const data = await response.json();
        setOptions((prev) => ({ ...prev, quotaOptions: data || [] }));
      } catch (error) {
        console.error("Error fetching quotas:", error);
      } finally {
        setLoading((prev) => ({ ...prev, quotas: false }));
      }
    };

    if (category) {
      fetchQuotaOptions();
      setQuota("");
    }
  }, [session, course, branch, round, category]);

  // Special case for MCA/MBA
  useEffect(() => {
    if (course === "MCA" || course === "MBA") {
      setBranch(course);
    }
  }, [course, setBranch]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <SelectField
          label="Academic Session"
          value={session}
          onChange={(e) => setSession(e.target.value)}
          options={options.sessionOptions}
          isLoading={loading.sessions}
          placeholder="Choose academic year"
        />

        <SelectField
          label="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          options={options.courseOptions}
          isLoading={loading.courses}
          isDisabled={!session}
          placeholder="B.Tech, MCA, MBA, etc."
        />

        {course !== "MBA" && course !== "MCA" && (
          <SelectField
            label="Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            options={options.branchOptions}
            isLoading={loading.branches}
            isDisabled={!course}
            placeholder="Select your branch"
          />
        )}

        <SelectField
          label="Counselling Round"
          value={round}
          onChange={(e) => setRound(e.target.value)}
          options={options.roundOptions}
          isLoading={loading.rounds}
          isDisabled={!branch}
          placeholder="Choose round number"
        />

        <SelectField
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={options.categoryOptions}
          isLoading={loading.categories}
          isDisabled={!round}
          placeholder="GEN, OBC, SC, etc."
        />

        <SelectField
          label="Quota"
          value={quota}
          onChange={(e) => setQuota(e.target.value)}
          options={options.quotaOptions}
          isLoading={loading.quotas}
          isDisabled={!category}
          placeholder="State, All India, etc."
        />
      </div>

      <div className="pt-4">
        <button
          onClick={handleFetchData}
          disabled={
            !session || !course || !branch || !round || !category || !quota
          }
          className={`
            w-full px-6 py-4 rounded-lg font-medium text-base
            transition-all duration-300 transform
            flex items-center justify-center gap-3
            ${
              !session || !course || !branch || !round || !category || !quota
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : " bg-secondary/10 text-white shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0"
            }
          `}
        >
          <FaSearch className="text-lg" />
          <span className="text-lg px-2 py-1 rounded-lg">
            Analyze Cutoff Data
          </span>
        </button>

        {(!session || !course || !branch || !round || !category || !quota) && (
          <p className="text-center text-sm text-gray-400 mt-3">
            Please fill in all required fields to analyze cutoff data
          </p>
        )}
      </div>
    </div>
  );
};

export default SearchForm;
