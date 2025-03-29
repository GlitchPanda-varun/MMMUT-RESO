'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { NoticeDialog } from "@/components/NoticeDialog";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Pencil, Trash2, Eye, ToggleLeft, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { ViewNoticeDialog } from "@/components/ViewNoticeDialog";
import { EditNoticeDialog } from "@/components/EditNoticeDialog";
import { Switch } from "@/components/ui/switch";

export default function NoticePage() {
    const router = useRouter();
    const [notices, setNotices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedNotice, setSelectedNotice] = useState(null);
    const [isViewOpen, setIsViewOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [updatingActiveStatus, setUpdatingActiveStatus] = useState(null);

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const response = await fetch('https://erp-back.vercel.app/api/induction-notice/all');
            const data = await response.json();
            if (data.success) {
                setNotices(data.data);
            } else {
                toast.error("Failed to fetch notices");
            }
        } catch (error) {
            console.error('Error fetching notices:', error);
            toast.error("Error loading notices");
        } finally {
            setIsLoading(false);
        }
    };



    const handleToggleActive = async (notice) => {
        try {
            setUpdatingActiveStatus(notice._id);
            const response = await fetch(
                `https://erp-back.vercel.app/api/induction-notice/update/${notice._id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        isActive: !notice.isActive
                    }),
                }
            );

            const data = await response.json();

            if (data.success) {
                toast.success(`Notice ${notice.isActive ? 'deactivated' : 'activated'} successfully`);
                fetchNotices(); // Refresh the list
            } else {
                toast.error(data.message || "Failed to update notice status");
            }
        } catch (error) {
            console.error('Error updating notice status:', error);
            toast.error("Error updating notice status");
        } finally {
            setUpdatingActiveStatus(null);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            PENDING: "bg-yellow-100 text-yellow-800",
            REVIEWING: "bg-blue-100 text-blue-800",
            INTERVIEW_1: "bg-purple-100 text-purple-800",
            INTERVIEW_2: "bg-indigo-100 text-indigo-800",
            ACCEPTED: "bg-green-100 text-green-800",
            REJECTED: "bg-red-100 text-red-800",
        };
        return colors[status] || "bg-gray-100 text-gray-800";
    };

    return (
        <div className="container mx-auto py-8">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle>Induction Notices</CardTitle>
                            <CardDescription>
                                Manage all induction process notices
                            </CardDescription>
                        </div>
                        <NoticeDialog onSuccess={fetchNotices} />
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                        </div>
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Posted By</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Messages</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {notices.map((notice) => (
                                        <TableRow key={notice._id}>
                                            <TableCell className="font-medium">{notice.title}</TableCell>
                                            <TableCell>
                                                <Badge className={getStatusColor(notice.status)}>
                                                    {notice.status.replace('_', ' ')}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                {notice.postedBy?.name || 'Unknown'}
                                            </TableCell>
                                            <TableCell>
                                                {format(new Date(notice.createdAt), 'MMM d, yyyy')}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">
                                                    {notice.messages.length} messages
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right flex items-center justify-end gap-2">
                                                <div className="flex items-center gap-2">
                                                    {updatingActiveStatus === notice._id ? (
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                    ) : (
                                                        <Switch
                                                            checked={notice.isActive}
                                                            onCheckedChange={() => handleToggleActive(notice)}
                                                            className="data-[state=checked]:bg-green-500"
                                                        />
                                                    )}
                                                    <span className="text-sm text-muted-foreground">
                                                        {notice.isActive ? 'Active' : 'Inactive'}
                                                    </span>
                                                </div>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem
                                                            onClick={() => {
                                                                setSelectedNotice(notice);
                                                                setIsViewOpen(true);
                                                            }}
                                                        >
                                                            <Eye className="mr-2 h-4 w-4" />
                                                            View Details
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => {
                                                                setSelectedNotice(notice);
                                                                setIsEditOpen(true);
                                                            }}
                                                        >
                                                            <Pencil className="mr-2 h-4 w-4" />
                                                            Edit Notice
                                                        </DropdownMenuItem>

                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {notices.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center py-8">
                                                No notices found. Create one to get started.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
            <ViewNoticeDialog
                notice={selectedNotice}
                isOpen={isViewOpen}
                onClose={() => {
                    setIsViewOpen(false);
                    setSelectedNotice(null);
                }}
            />
            <EditNoticeDialog
                notice={selectedNotice}
                isOpen={isEditOpen}
                onClose={() => {
                    setIsEditOpen(false);
                    setSelectedNotice(null);
                }}
                onSuccess={fetchNotices}
            />
        </div>
    );
}

