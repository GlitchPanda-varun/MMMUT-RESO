'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Loader2,
    CheckCircle,
    Clock,
    XCircle,
    User,
    FileText,
    Calendar,
    Mail,
    Phone,
    BookOpen,
    Building2,
    AlertCircle,
    Github,
    Code2,
    BrainCircuit,
    Palette,
    PenTool,
    Code,
    GraduationCap,
    Users,
    Target,
    MessageSquare
} from "lucide-react";
import Image from 'next/image';

// Add this new constant for timeline steps
const timelineSteps = {
    'pending': [
        { title: 'Form Submitted', status: 'completed' },
        { title: 'Initial Form Review', status: 'pending' },
        { title: 'Interview Round 1', status: 'pending' },
        { title: 'Interview Round 2', status: 'pending' },
        { title: 'Final Decision', status: 'pending' }
    ],
    'reviewing': [
        { title: 'Form Submitted', status: 'completed' },
        { title: 'Initial Form Review', status: 'current' },
        { title: 'Interview Round 1', status: 'pending' },
        { title: 'Interview Round 2', status: 'pending' },
        { title: 'Final Decision', status: 'pending' }
    ],
    'interview_1': [
        { title: 'Form Submitted', status: 'completed' },
        { title: 'Initial Form Review', status: 'completed' },
        { title: 'Interview Round 1', status: 'current' },
        { title: 'Interview Round 2', status: 'pending' },
        { title: 'Final Decision', status: 'pending' }
    ],
    'interview_2': [
        { title: 'Form Submitted', status: 'completed' },
        { title: 'Initial Form Review', status: 'completed' },
        { title: 'Interview Round 1', status: 'completed' },
        { title: 'Interview Round 2', status: 'current' },
        { title: 'Final Decision', status: 'pending' }
    ],
    'accepted': [
        { title: 'Form Submitted', status: 'completed' },
        { title: 'Initial Form Review', status: 'completed' },
        { title: 'Interview Round 1', status: 'completed' },
        { title: 'Interview Round 2', status: 'completed' },
        { title: 'Final Decision', status: 'completed', variant: 'success' }
    ],
    'rejected': [
        { title: 'Form Submitted', status: 'completed' },
        { title: 'Initial Form Review', status: 'completed' },
        { title: 'Interview Round 1', status: 'completed' },
        { title: 'Interview Round 2', status: 'completed' },
        { title: 'Final Decision', status: 'completed', variant: 'error' }
    ]
};

// Update the status colors object
const statusColors = {
    'pending': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    'reviewing': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'interview_1': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    'interview_2': 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    'accepted': 'bg-green-500/10 text-green-500 border-green-500/20',
    'rejected': 'bg-red-500/10 text-red-500 border-red-500/20'
};

// Update the status icons object
const statusIcons = {
    'pending': Clock,
    'reviewing': FileText,
    'interview_1': Users,
    'interview_2': Users,
    'accepted': CheckCircle,
    'rejected': XCircle
};

const DashboardPage = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [userData, setUserData] = useState(null);
    const [inductionData, setInductionData] = useState(null);

    useEffect(() => {
        const validateAuth = async () => {
            try {
                const storedUserData = localStorage.getItem('user');
                if (!storedUserData) {
                    router.push('/auth/Login');
                    return;
                }

                const user = JSON.parse(storedUserData);
                const token = user.token;

                if (!token) {
                    router.push('/auth/Login');
                    return;
                }

                // Fetch induction form data
                try {
                    const inductionResponse = await axios.get(
                        `https://erp-back.vercel.app/api/induction/${user._id}`,
                        {
                            headers: {
                                'Authorization': `Bearer ${token}`,
                                'Content-Type': 'application/json'
                            }
                        }
                    );

                    console.log('API Response:', inductionResponse.data);

                    if (!inductionResponse.data.success) {
                        // No induction form found, redirect to induction form
                        router.push('/joinus/induction');
                        return;
                    }

                    setUserData(user);
                    setInductionData(inductionResponse.data.data);

                    console.log('Induction Data Set:', inductionResponse.data.data);
                } catch (error) {
                    console.error('Error fetching induction data:', error);
                    toast.error('Failed to fetch application status');
                    router.push('/joinus/induction');
                }
            } catch (error) {
                console.error('Auth validation error:', error);
                toast.error('Authentication failed. Please login again.');
                router.push('/auth/Login');
            } finally {
                setIsLoading(false);
            }
        };

        validateAuth();
    }, [router]);

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    // Get the appropriate status color and icon
    const status = (inductionData?.status || 'pending').toLowerCase();
    const StatusIcon = statusIcons[status];

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto py-8 px-4 md:px-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Status Card */}
                    <Card className="col-span-full md:col-span-2 lg:col-span-3">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-2xl font-bold">Application Status</CardTitle>
                                    <CardDescription>Track your induction application progress</CardDescription>
                                </div>
                                <Badge
                                    variant="outline"
                                    className={cn(
                                        "px-4 py-2 text-sm font-medium capitalize",
                                        statusColors[status]
                                    )}
                                >
                                    <StatusIcon className="w-4 h-4 mr-2" />
                                    {status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="relative w-20 h-20 rounded-full overflow-hidden border">
                                        <Image
                                            src={inductionData?.personalInfo?.image || '/placeholder.png'}
                                            alt="Profile"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold">{inductionData?.personalInfo?.name}</h3>
                                        <p className="text-sm text-muted-foreground">Application ID: {inductionData?._id?.slice(-8)}</p>
                                    </div>
                                </div>

                                <Separator className="my-6" />

                                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <User className="w-4 h-4" />
                                            Roll Number
                                        </div>
                                        <p className="font-medium">{inductionData?.personalInfo?.rollNumber}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Building2 className="w-4 h-4" />
                                            Branch
                                        </div>
                                        <p className="font-medium">{inductionData?.personalInfo?.branch}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <BookOpen className="w-4 h-4" />
                                            Semester
                                        </div>
                                        <p className="font-medium">{inductionData?.personalInfo?.semester}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Mail className="w-4 h-4" />
                                            Email
                                        </div>
                                        <p className="font-medium">{inductionData?.personalInfo?.email}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Phone className="w-4 h-4" />
                                            Phone
                                        </div>
                                        <p className="font-medium">{inductionData?.personalInfo?.phone}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="w-4 h-4" />
                                            Submitted On
                                        </div>
                                        <p className="font-medium">
                                            {new Date(inductionData?.createdAt).toLocaleDateString('en-US', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skills Overview Card */}
                    <Card className="col-span-full md:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BrainCircuit className="w-5 h-5" />
                                Skills Overview
                            </CardTitle>
                            <CardDescription>Your technical and professional capabilities</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-6 md:grid-cols-2">
                                {/* Design & Multimedia */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2">
                                        <Palette className="w-4 h-4 text-purple-500" />
                                        <h4 className="font-semibold">Design & Multimedia</h4>
                                    </div>
                                    {inductionData?.skills?.designMultimedia?.map((skill, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="text-sm">{skill.skill}</span>
                                            <Badge variant={skill.rating === "Don't Know" ? "outline" : "default"}>
                                                {skill.rating}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>

                                {/* Programming & Tech */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2">
                                        <Code className="w-4 h-4 text-blue-500" />
                                        <h4 className="font-semibold">Programming & Tech</h4>
                                    </div>
                                    {inductionData?.skills?.programmingTech?.map((skill, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="text-sm">{skill.skill}</span>
                                            <Badge variant={skill.rating === "Don't Know" ? "outline" : "default"}>
                                                {skill.rating}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Portfolio & Links */}
                    <Card className="col-span-full md:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Code2 className="w-5 h-5" />
                                Portfolio & Profiles
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {Object.entries(inductionData?.portfolio || {}).map(([platform, url]) => (
                                <a
                                    key={platform}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted transition-colors"
                                >
                                    {platform === 'github' && <Github className="w-5 h-5" />}
                                    {platform === 'codechef' && <Code className="w-5 h-5" />}
                                    {platform === 'codeforces' && <Code2 className="w-5 h-5" />}
                                    <span className="capitalize">{platform}</span>
                                </a>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Important Notice */}
                    <Card className="col-span-full md:col-span-1 lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Important Notice</CardTitle>
                            <CardDescription>Updates about your application</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-lg border bg-card p-4">
                                <div className="flex items-start gap-4">
                                    <AlertCircle className="w-6 h-6 text-blue-500 mt-1" />
                                    <div className="space-y-1">
                                        <p className="font-medium">Application Under Review</p>
                                        <p className="text-sm text-muted-foreground">
                                            Your application is currently being reviewed by our team. We will notify you about the next steps through email. Please make sure to check your email regularly.
                                        </p>
                                        <div className="pt-4 flex gap-4">

                                            <Button className="w-full" onClick={() => window.location.href = 'mailto:mmmutresonance@gmail.com'}>Contact Support</Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Application Timeline */}
                    <Card className="col-span-full md:col-span-1">
                        <CardHeader>
                            <CardTitle>Application Timeline</CardTitle>
                            <CardDescription>Track your application progress</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[400px] pr-4">
                                <div className="relative">
                                    <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-muted" />
                                    <div className="space-y-6">
                                        {timelineSteps[status]?.map((step, index) => (
                                            <div key={index} className="relative pl-8">
                                                <div
                                                    className={cn(
                                                        "absolute left-0 w-4 h-4 rounded-full border-2 bg-background",
                                                        step.status === 'completed' && step.variant === 'error' && "border-red-500 bg-red-500/20",
                                                        step.status === 'completed' && step.variant === 'success' && "border-green-500 bg-green-500/20",
                                                        step.status === 'completed' && !step.variant && "border-green-500",
                                                        step.status === 'current' && "border-blue-500 animate-pulse",
                                                        step.status === 'pending' && "border-muted-foreground"
                                                    )}
                                                />
                                                <div className={cn(
                                                    "space-y-1",
                                                    step.status === 'current' && "text-blue-500"
                                                )}>
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-medium">{step.title}</p>
                                                        {step.status === 'current' && (
                                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-500/10 text-blue-500">
                                                                In Progress
                                                            </span>
                                                        )}
                                                        {step.status === 'completed' && step.variant === 'success' && (
                                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                                        )}
                                                        {step.status === 'completed' && step.variant === 'error' && (
                                                            <XCircle className="w-4 h-4 text-red-500" />
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">
                                                        {step.status === 'completed' ? (
                                                            new Date(inductionData?.updatedAt).toLocaleDateString('en-US', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric'
                                                            })
                                                        ) : (
                                                            step.status === 'current' ? 'In Progress' : 'Pending'
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;