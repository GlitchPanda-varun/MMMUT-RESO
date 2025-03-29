'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Eye, EyeIcon, View } from 'lucide-react';
import { NoticeDialog } from '@/components/NoticeDialog';
import Link from 'next/link';

const ITEMS_PER_PAGE = 10;

export default function AdminPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [applications, setApplications] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [departmentFilter, setDepartmentFilter] = useState('all');
    const [semesterFilter, setSemesterFilter] = useState('all');
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    const [updatingStatus, setUpdatingStatus] = useState(null);
    const [isSendingEmails, setIsSendingEmails] = useState(false);

    useEffect(() => {
        const verifyAccess = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    router.push('/auth/login');
                    return;
                }

                const userStr = localStorage.getItem('user');
                if (!userStr) {
                    router.push('/auth/login');
                    return;
                }

                const user = JSON.parse(userStr);
                if (!user.team) {
                    router.push('/auth/login');
                    return;
                }

                const response = await fetch('https://erp-back.vercel.app/api/induction/all/forms');
                const data = await response.json();
                if (data.success) {
                    setApplications(data.data);
                } else {
                    toast.error("Failed to fetch applications");
                }
                setIsLoading(false);
            } catch (error) {
                console.error('Error:', error);
                toast.error("Error loading applications");
                router.push('/auth/login');
            }
        };

        verifyAccess();
    }, [router]);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'accepted':
                return 'bg-green-100 text-green-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'reviewing':
                return 'bg-blue-100 text-blue-800';
            case 'interview_1':
                return 'bg-purple-100 text-purple-800';
            case 'interview_2':
                return 'bg-indigo-100 text-indigo-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const handleStatusChange = async (applicationId, newStatus) => {
        try {
            setUpdatingStatus(applicationId);
            const user = JSON.parse(localStorage.getItem('user'));
            if (user && user.team === true) {
                const response = await fetch(`https://erp-back.vercel.app/api/induction/status/${applicationId}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ status: newStatus.toUpperCase() })
                });
                const data = await response.json();
                if (data.success) {
                    setApplications(applications.map(app =>
                        app._id === applicationId
                            ? { ...app, status: newStatus.toUpperCase() }
                            : app
                    ));
                    toast.success(`Status updated to ${newStatus}`);
                } else {
                    toast.error("Failed to update status");
                }
            } else {
                toast.error("User does not have permission to update status.");
            }

        } catch (error) {
            console.error('Error updating status:', error);
            toast.error("Error updating status");
        } finally {
            setUpdatingStatus(null);
        }
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedApplications = [...applications].sort((a, b) => {
        if (!sortConfig.key) return 0;

        let aValue = a;
        let bValue = b;

        // Handle nested properties
        sortConfig.key.split('.').forEach(key => {
            aValue = aValue[key];
            bValue = bValue[key];
        });

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
    });

    const getSkillBadges = (skills, limit = 3) => {
        if (!skills) return [];

        const allSkills = [
            ...(skills.designMultimedia || []),
            ...(skills.programmingTech || []),
            ...(skills.contentWriting || []),
            ...(skills.additionalSkills || [])
        ].filter(skill => skill && skill.rating && skill.rating !== "Don't Know");

        return allSkills.slice(0, limit).map((skill, idx) => (
            <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-2">
                {skill.skill} - {skill.rating}
            </span>
        ));
    };

    // Get unique departments
    const departments = [...new Set(applications.map(app => app.student.department))];

    // Get unique semesters
    const semesters = [...new Set(applications.map(app => app.student.semester))].sort((a, b) => a - b);

    const filteredApplications = sortedApplications.filter(app => {
        // Add null checks and default values
        const name = app?.personalInfo?.name || '';
        const email = app?.student?.email || '';
        const status = app?.status || '';
        const department = app?.student?.department || '';
        const semester = app?.student?.semester || '';

        const matchesSearch = searchTerm === '' ||
            name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === 'all' ||
            status.toLowerCase() === statusFilter.toLowerCase();

        const matchesDepartment =
            departmentFilter === 'all' ||
            department === departmentFilter;

        const matchesSemester =
            semesterFilter === 'all' ||
            semester.toString() === semesterFilter;

        return matchesSearch && matchesStatus && matchesDepartment && matchesSemester;
    });

    // Pagination
    const totalPages = Math.ceil(filteredApplications.length / ITEMS_PER_PAGE);
    const paginatedApplications = filteredApplications.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleBulkEmailsByStatus = async (status) => {
        try {
            setIsSendingEmails(true);

            // Get all applications with the specified status
            const candidateIds = applications
                .filter(app => app.status.toLowerCase() === status.toLowerCase())
                .map(app => app._id);

            if (candidateIds.length === 0) {
                toast.info('No candidates found with this status');
                return;
            }

            const response = await fetch('http://localhost:4000/api/induction/notify-shortlisted', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    status: status.toUpperCase(),
                    candidates: candidateIds
                })
            });



            const data = await response.json();

            if (data.success) {
                toast.success(`Emails sent to ${data.results.length} candidates`);
                if (data.errors.length > 0) {
                    toast.warning(`Failed to send ${data.errors.length} emails`);
                }
            } else {
                toast.error('Failed to send emails');
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Error sending emails');
        } finally {
            setIsSendingEmails(false);
        }
    };
    // hello

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-4 md:p-8 bg-gradient-to-b">
            <div className="max-w-[1400px] mx-auto rounded-xl shadow-lg border">
                {/* Header section */}
                <div className="p-6 border-b bg-[#353535] rounded-t-xl">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-[#fff]">
                                Induction Applications Dashboard
                            </h1>
                            <p className="text-gray-500 mt-1">
                                Total Applications: {applications.length}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <div className="stats-card bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                                <div className="flex flex-col">
                                    <span className="text-sm text-yellow-800 font-medium">
                                        Pending: {applications.filter(app => app.status.toLowerCase() === 'pending').length}
                                    </span>
                                    <button
                                        onClick={() => handleBulkEmailsByStatus('pending')}
                                        disabled={isSendingEmails}
                                        className="mt-2 text-xs bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                                    >
                                        Send Emails
                                    </button>
                                </div>
                            </div>
                            <div className="stats-card bg-blue-50 border border-blue-200 rounded-lg p-3">
                                <div className="flex flex-col">
                                    <span className="text-sm text-blue-800 font-medium">
                                        Reviewing: {applications.filter(app => app.status.toLowerCase() === 'reviewing').length}
                                    </span>
                                    <button
                                        onClick={() => handleBulkEmailsByStatus('reviewing')}
                                        disabled={isSendingEmails}
                                        className="mt-2 text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                    >
                                        Send Emails
                                    </button>
                                </div>
                            </div>
                            <div className="stats-card bg-purple-50 border border-purple-200 rounded-lg p-3">
                                <div className="flex flex-col">
                                    <span className="text-sm text-purple-800 font-medium">
                                        Interview 1: {applications.filter(app => app.status.toLowerCase() === 'interview_1').length}
                                    </span>
                                    <button
                                        onClick={() => handleBulkEmailsByStatus('interview_1')}
                                        disabled={isSendingEmails}
                                        className="mt-2 text-xs bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600"
                                    >
                                        Send Emails
                                    </button>
                                </div>
                            </div>
                            <div className="stats-card bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                                <div className="flex flex-col">
                                    <span className="text-sm text-indigo-800 font-medium">
                                        Interview 2: {applications.filter(app => app.status.toLowerCase() === 'interview_2').length}
                                    </span>
                                    <button
                                        onClick={() => handleBulkEmailsByStatus('interview_2')}
                                        disabled={isSendingEmails}
                                        className="mt-2 text-xs bg-indigo-500 text-white px-2 py-1 rounded hover:bg-indigo-600"
                                    >
                                        Send Emails
                                    </button>
                                </div>
                            </div>
                            <div className="stats-card bg-green-50 border border-green-200 rounded-lg p-3">
                                <div className="flex flex-col">
                                    <span className="text-sm text-green-800 font-medium">
                                        Accepted: {applications.filter(app => app.status.toLowerCase() === 'accepted').length}
                                    </span>
                                    <button
                                        onClick={() => handleBulkEmailsByStatus('accepted')}
                                        disabled={isSendingEmails}
                                        className="mt-2 text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                                    >
                                        Send Emails
                                    </button>
                                </div>
                            </div>
                            <div className="stats-card bg-red-50 border border-red-200 rounded-lg p-3">
                                <div className="flex flex-col">
                                    <span className="text-sm text-red-800 font-medium">
                                        Rejected: {applications.filter(app => app.status.toLowerCase() === 'rejected').length}
                                    </span>
                                    <button
                                        onClick={() => handleBulkEmailsByStatus('rejected')}
                                        disabled={isSendingEmails}
                                        className="mt-2 text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                    >
                                        Send Emails
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Filters section */}
                <div className="p-4">
                    <div className="grid md:grid-cols-5 gap-4 mb-6">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-[#131313] text-[#fff]"
                            />
                        </div>
                        <Select
                            value={departmentFilter}
                            onValueChange={setDepartmentFilter}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filter by department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Departments</SelectItem>
                                {departments.map(dept => (
                                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select
                            value={semesterFilter}
                            onValueChange={setSemesterFilter}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filter by semester" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Semesters</SelectItem>
                                {semesters.map(sem => (
                                    <SelectItem key={sem} value={sem.toString()}>Semester {sem}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select
                            value={statusFilter}
                            onValueChange={setStatusFilter}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="reviewing">Reviewing</SelectItem>
                                <SelectItem value="interview_1">Interview 1</SelectItem>
                                <SelectItem value="interview_2">Interview 2</SelectItem>
                                <SelectItem value="accepted">Accepted</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                        </Select>

                        <div className='flex gap-4 items-center'>
                            <NoticeDialog />
                            <Link href="/joinus/admin/notice" className='flex p-2 gap-1 items-center'>

                                <span className="text-blue-500 hover:text-blue-700 text-xs transition-colors">
                                    Manage Notices
                                </span>
                            </Link>
                        </div>

                    </div>

                    {/* Table section */}
                    <div className="rounded-lg border overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-[#131313]">
                                    <TableHead className="font-semibold text-[#fff] text-center">S.No</TableHead>
                                    <TableHead
                                        className="font-semibold cursor-pointer hover:bg-gray-700 text-[#fff] text-center"
                                        onClick={() => handleSort('personalInfo.name')}
                                    >
                                        Applicant {sortConfig.key === 'personalInfo.name' && (
                                            sortConfig.direction === 'asc' ? '↑' : '↓'
                                        )}
                                    </TableHead>
                                    <TableHead className="font-semibold text-[#fff] text-center">Department & Semester</TableHead>
                                    <TableHead className="font-semibold text-[#fff] text-center">Skills</TableHead>
                                    <TableHead className="font-semibold text-[#fff] text-center">Status</TableHead>
                                    <TableHead className="font-semibold text-[#fff] text-center">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paginatedApplications.map((application, index) => (
                                    <TableRow key={application._id}>
                                        <TableCell>
                                            {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-3">
                                                <Image
                                                    src={application.personalInfo.image}
                                                    alt={application.personalInfo.name}
                                                    width={40}
                                                    height={40}
                                                    className="rounded-full"
                                                />
                                                <div className="flex flex-col ml-2 mr-2" >
                                                    <div className="font-medium">
                                                        {application.personalInfo.name}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {application.student.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <div className="font-medium">
                                                {application.student.department}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                Semester {application.student.semester}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {getSkillBadges(application.skills)}
                                                {application.skills?.designMultimedia?.length > 3 && (
                                                    <button
                                                        onClick={() => setSelectedApplication(application)}
                                                        className="text-sm text-blue-600 hover:text-blue-800"
                                                    >
                                                        +{application.skills.designMultimedia.length - 3} more
                                                    </button>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                                                {application.status}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex space-x-2">
                                                <Select
                                                    value={application.status.toLowerCase()}
                                                    onValueChange={(value) => handleStatusChange(application._id, value)}
                                                >
                                                    <SelectTrigger className="w-[130px]">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="pending">Pending</SelectItem>
                                                        <SelectItem value="reviewing">Reviewing</SelectItem>
                                                        <SelectItem value="interview_1">Interview 1</SelectItem>
                                                        <SelectItem value="interview_2">Interview 2</SelectItem>
                                                        <SelectItem value="accepted">Accept</SelectItem>
                                                        <SelectItem value="rejected">Reject</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <button
                                                    onClick={() => setSelectedApplication(application)}
                                                    className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-600 hover:border-blue-800 rounded-lg transition-colors"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Pagination */}
                    <div className="mt-4 flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                            Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredApplications.length)} of {filteredApplications.length} entries
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="px-3 py-1 border rounded-md disabled:opacity-50"
                            >
                                Previous
                            </button>
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`px-3 py-1 border rounded-md ${currentPage === i + 1 ? 'bg-blue-500 text-white' : ''}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1 border rounded-md disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Application Details Modal */}
            {selectedApplication && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-[#1a1a1a] text-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
                        {/* Modal Header with Image */}
                        <div className="p-6 border-b border-gray-700 sticky top-0 bg-[#1a1a1a] z-10">
                            <div className="flex justify-between items-start">
                                <div className="flex gap-4 items-center">
                                    <div className="h-20 w-20 rounded-full overflow-hidden">
                                        <Image
                                            src={selectedApplication.personalInfo.image}
                                            alt={selectedApplication.personalInfo.name}
                                            width={80}
                                            height={80}
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-semibold text-white">{selectedApplication.personalInfo.name}</h2>
                                        <p className="text-gray-400 text-sm mt-1">
                                            Application ID: {selectedApplication._id.slice(-8)}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedApplication(null)}
                                    className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-6 space-y-8 overflow-y-auto max-h-[calc(90vh-80px)]">
                            {/* Status Section */}
                            <section className="bg-gray-800/50 p-4 rounded-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm">Current Status</p>
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-1 ${getStatusColor(selectedApplication.status)}`}>
                                            {selectedApplication.status}
                                        </span>
                                    </div>
                                    <Select
                                        value={selectedApplication.status.toLowerCase()}
                                        onValueChange={(value) => handleStatusChange(selectedApplication._id, value)}
                                    >
                                        <SelectTrigger className="w-[180px] bg-gray-700 border-gray-600">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="reviewing">Reviewing</SelectItem>
                                            <SelectItem value="interview_1">Interview 1</SelectItem>
                                            <SelectItem value="interview_2">Interview 2</SelectItem>
                                            <SelectItem value="accepted">Accept</SelectItem>
                                            <SelectItem value="rejected">Reject</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </section>

                            {/* Personal Information */}
                            <section className="bg-gray-800/50 p-6 rounded-lg">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Personal Information
                                </h3>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-gray-400 text-sm">Full Name</p>
                                            <p className="font-medium text-white mt-1">{selectedApplication.personalInfo.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-sm">Roll Number</p>
                                            <p className="font-medium text-white mt-1">{selectedApplication.personalInfo.rollNumber}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-sm">Branch</p>
                                            <p className="font-medium text-white mt-1">{selectedApplication.personalInfo.branch}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-sm">Semester</p>
                                            <p className="font-medium text-white mt-1">{selectedApplication.personalInfo.semester}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-gray-400 text-sm">Email</p>
                                            <p className="font-medium text-white mt-1">{selectedApplication.personalInfo.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-sm">Phone</p>
                                            <p className="font-medium text-white mt-1">{selectedApplication.personalInfo.phone}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-6 space-y-4">
                                    <div>
                                        <p className="text-gray-400 text-sm">Brief Introduction</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personalInfo.introduction}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Strengths</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personalInfo.strengths}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Weaknesses</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personalInfo.weaknesses}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Achievements</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personalInfo.achievements}
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Skills Section */}
                            <section className="bg-gray-800/50 p-6 rounded-lg">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                    Skills
                                </h3>
                                <div className="space-y-6">
                                    {Object.entries(selectedApplication.skills).map(([category, skills]) => (
                                        <div key={category} className="border-t border-gray-700 pt-4 first:border-0 first:pt-0">
                                            <h4 className="text-md font-medium mb-3 text-gray-300 capitalize">
                                                {category.replace(/([A-Z])/g, ' $1').trim()}
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {skills.map((skill, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${skill.rating === 'Advanced' ? 'bg-green-900/50 text-green-300' :
                                                            skill.rating === 'Intermediate' ? 'bg-blue-900/50 text-blue-300' :
                                                                skill.rating === 'Basic' ? 'bg-yellow-900/50 text-yellow-300' :
                                                                    'bg-gray-700 text-gray-300'
                                                            }`}
                                                    >
                                                        {skill.skill}
                                                        <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${skill.rating === 'Advanced' ? 'bg-green-800 text-green-200' :
                                                            skill.rating === 'Intermediate' ? 'bg-blue-800 text-blue-200' :
                                                                skill.rating === 'Basic' ? 'bg-yellow-800 text-yellow-200' :
                                                                    'bg-gray-600 text-gray-300'
                                                            }`}>
                                                            {skill.rating}
                                                        </span>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* MMMUT Reso Section */}
                            <section className="bg-gray-800/50 p-6 rounded-lg">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    MMMUT Reso Questions
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-gray-400 text-sm">Why should we induct you?</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.mmmutReso.whyInduct}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">What inspired you to join MMMUT Reso?</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.mmmutReso.inspiration}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Suggested Changes</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.mmmutReso.suggestedChanges}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Expectations</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.mmmutReso.expectations}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Thoughts about MMMUT Reso</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.mmmutReso.thoughts}
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Personality Section */}
                            <section className="bg-gray-800/50 p-6 rounded-lg">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    Personality & Team Work
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-gray-400 text-sm">Team Experience</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personality.teamExperience}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Conflict Resolution</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personality.conflictResolution}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Team Bonding</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personality.teamBonding}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Feedback Response</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personality.feedbackResponse}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Time Management</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personality.timeManagement}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm">Other Societies</p>
                                        <p className="text-white mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                                            {selectedApplication.personality.otherSocieties}
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Portfolio Section */}
                            <section className="bg-gray-800/50 p-6 rounded-lg">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Portfolio & Links
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {Object.entries(selectedApplication.portfolio).map(([key, value]) => (
                                        value && (
                                            <div key={key} className="p-3 bg-gray-700/50 rounded-lg">
                                                <p className="text-sm text-gray-400 capitalize mb-1">
                                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                                </p>
                                                <a
                                                    href={value}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-400 hover:text-blue-300 hover:underline text-sm break-all"
                                                >
                                                    {value}
                                                </a>
                                            </div>
                                        )
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
} 