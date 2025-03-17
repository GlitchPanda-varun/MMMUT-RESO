'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { dummyApplications } from './dummyData';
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
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardContent } from "@/components/ui/card"

export default function AdminPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [applications, setApplications] = useState(dummyApplications);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        const verifyAccess = async () => {
            try {
                // Get token from localStorage
                const token = localStorage.getItem('token');
                if (!token) {
                    router.push('/auth/login');
                    return;
                }

                // Get user from localStorage
                const userStr = localStorage.getItem('user');
                if (!userStr) {
                    router.push('/auth/login');
                    return;
                }

                const user = JSON.parse(userStr);

                // Check if user has team access
                if (!user.team) {
                    router.push('/auth/login');
                    return;
                }

                // Verify token with backend (optional but recommended)
                // const response = await fetch('/api/verify-token', {
                //     headers: {
                //         Authorization: `Bearer ${token}`
                //     }
                // });
                // if (!response.ok) {
                //     throw new Error('Token verification failed');
                // }

                setIsLoading(false);
            } catch (error) {
                console.error('Authentication error:', error);
                router.push('/auth/login');
            }
        };

        verifyAccess();
    }, [router]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const handleStatusChange = (applicationId, newStatus) => {
        setApplications(applications.map(app =>
            app.id === applicationId
                ? { ...app, responses: { ...app.responses, review_status: newStatus } }
                : app
        ));
    };

    const filteredApplications = applications.filter(app => {
        const matchesSearch =
            app.applicant_info.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.applicant_info.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === 'all' ||
            app.responses.review_status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-4 md:p-8">
            <Card className="max-w-[1400px] mx-auto">
                <CardHeader className="space-y-1">
                    <h1 className="text-2xl font-bold tracking-tight">
                        Induction Applications Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                        Manage and review student applications for club membership
                    </p>
                </CardHeader>

                <CardContent>
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <div className="relative flex-1 max-w-sm">
                            <Input
                                type="text"
                                placeholder="Search by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full"
                            />
                        </div>
                        <Select
                            value={statusFilter}
                            onValueChange={setStatusFilter}
                        >
                            <SelectTrigger className="w-full md:w-[180px]">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="approved">Approved</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="rounded-md border bg-card">
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-muted/50">
                                    <TableHead className="font-semibold">Name</TableHead>
                                    <TableHead className="font-semibold">Branch & Semester</TableHead>
                                    <TableHead className="font-semibold">Skills</TableHead>
                                    <TableHead className="font-semibold">Status</TableHead>
                                    <TableHead className="font-semibold">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredApplications.map((application) => (
                                    <TableRow key={application.id} className="hover:bg-muted/50">
                                        <TableCell>
                                            <div className="font-medium">
                                                {application.applicant_info.name}
                                            </div>
                                            <div className="text-sm text-muted-foreground">
                                                {application.applicant_info.email}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium">
                                                {application.responses.q1_Branch}
                                            </div>
                                            <div className="text-sm text-muted-foreground">
                                                Semester {application.responses.q1_Semester}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {Object.entries(application.responses)
                                                    .filter(([key]) => key.startsWith('q4_'))
                                                    .map(([key, value]) => (
                                                        <span
                                                            key={key}
                                                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
                                                        >
                                                            {key.replace('q4_', '')} - {value}
                                                        </span>
                                                    ))}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.responses.review_status)}`}>
                                                {application.responses.review_status}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <Select
                                                value={application.responses.review_status}
                                                onValueChange={(value) => handleStatusChange(application.id, value)}
                                            >
                                                <SelectTrigger className="w-[130px]">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="pending">Pending</SelectItem>
                                                    <SelectItem value="approved">Approve</SelectItem>
                                                    <SelectItem value="rejected">Reject</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
} 