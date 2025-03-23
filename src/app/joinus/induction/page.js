'use client';
import React from 'react';
import { useState, useEffect, useMemo, useCallback } from 'react';
import formData from './sample.json';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, CheckCircle2, ChevronRight, ChevronLeft, Save, RotateCcw, AlertCircle, Clock } from "lucide-react";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import axios from 'axios';

// Memoized components for different question types
const RatingButton = React.memo(({ option, active, onClick }) => (
    <Button
        type="button"
        size="sm"
        variant={active ? "default" : "outline"}
        onClick={onClick}
        className={cn(
            "flex-1 transition-all duration-200 hover:scale-105 min-w-[40px]",
            "text-xs md:text-sm py-1.5 px-2 md:py-2 md:px-3",
            active && "ring-2 ring-offset-2 ring-primary bg-primary/90 hover:bg-primary"
        )}
    >
        {option}
    </Button>
));
RatingButton.displayName = 'RatingButton';

const CategoryButton = React.memo(({ category, hasAnswers, isCurrent, onClick, validateCategory }) => (
    <Button
        variant="ghost"
        className={cn(
            "w-full justify-start text-left font-normal transition-all duration-200",
            isCurrent && "bg-accent/50 font-medium",
            hasAnswers && "text-green-600",
            "hover:bg-accent/30"
        )}
        onClick={() => {
            if (validateCategory(category)) {
                onClick();
            }
        }}
    >
        <div className="flex items-center w-full justify-between">
            <div className="flex items-center">
                <div className={cn(
                    "h-2 w-2 rounded-full mr-2 transition-all duration-300",
                    hasAnswers ? "bg-green-500 scale-110" : "bg-gray-300"
                )} />
                {category}
            </div>
            {hasAnswers && (
                <CheckCircle2
                    className={cn(
                        "h-4 w-4 transition-all duration-300",
                        "text-green-500"
                    )}
                />
            )}
        </div>
    </Button>
));
CategoryButton.displayName = 'CategoryButton';

const TextQuestion = React.memo(({ question, value, onChange }) => (
    <div className="space-y-2 w-full">
        <Input
            id={question.id}
            type="text"
            placeholder={question.placeholder}
            value={value || ''}
            onChange={onChange}
            className="w-full md:w-[300px]"
        />
    </div>
));
TextQuestion.displayName = 'TextQuestion';

const TextareaQuestion = React.memo(({ question, value, onChange }) => (
    <div className="space-y-2">

        <Textarea
            id={question.id}
            placeholder={question.placeholder}
            value={value || ''}
            onChange={onChange}
            className="min-h-[120px] resize-none"
        />
    </div>
));
TextareaQuestion.displayName = 'TextareaQuestion';

// Component to display countdown timer
const CountdownTimer = React.memo(({ timeRemaining, onClick }) => (
    <Badge
        variant="outline"
        className="py-1.5 px-3 bg-primary/10 hover:bg-primary/20 cursor-pointer transition-all duration-200"
        onClick={onClick}
    >
        <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs">
                {timeRemaining.days > 0 && `${timeRemaining.days}d `}
                {timeRemaining.hours}h {timeRemaining.minutes}m {timeRemaining.seconds}s
            </span>
        </div>
    </Badge>
));
CountdownTimer.displayName = 'CountdownTimer';

// Component to display when form is closed
const FormClosedMessage = () => {
    const deadline = new Date('2025-03-24T22:00:00');
    const formattedDate = deadline.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    const formattedTime = deadline.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-4rem)] bg-background">
            <div className="max-w-md text-center space-y-6 p-6">
                <AlertCircle className="h-16 w-16 text-destructive mx-auto opacity-80" />
                <h1 className="text-2xl font-bold tracking-tight">Induction Form Closed</h1>
                <p className="text-muted-foreground">
                    The induction form submission period has ended at {formattedTime} on {formattedDate}. If you need any assistance, please contact us at mmmut.xyz@gmail.com
                </p>
                <Button onClick={() => window.location.href = '/'} className="mt-4">
                    Return to Home
                </Button>
            </div>
        </div>
    );
};

// Component to display detailed timer information in dialog
const CountdownDialog = ({ isOpen, onClose, timeRemaining }) => {
    const deadline = new Date('2025-03-24T22:00:00');
    const formattedDate = deadline.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    const formattedTime = deadline.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Form Submission Deadline</DialogTitle>
                    <DialogDescription>
                        You have until {formattedTime} on {formattedDate} to complete and submit your induction form.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-4 gap-4 py-4">
                    <div className="flex flex-col items-center justify-center p-3 bg-muted rounded-lg">
                        <span className="text-2xl font-bold">{timeRemaining.days}</span>
                        <span className="text-xs text-muted-foreground">Days</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 bg-muted rounded-lg">
                        <span className="text-2xl font-bold">{timeRemaining.hours}</span>
                        <span className="text-xs text-muted-foreground">Hours</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 bg-muted rounded-lg">
                        <span className="text-2xl font-bold">{timeRemaining.minutes}</span>
                        <span className="text-xs text-muted-foreground">Minutes</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 bg-muted rounded-lg">
                        <span className="text-2xl font-bold">{timeRemaining.seconds}</span>
                        <span className="text-xs text-muted-foreground">Seconds</span>
                    </div>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                    Ensure you complete all sections of the form before the deadline. Your progress is automatically saved.
                </p>
            </DialogContent>
        </Dialog>
    );
};

const InductionForm = () => {
    const router = useRouter();
    const [formResponses, setFormResponses] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('inductionFormResponses');
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });
    const [currentCategory, setCurrentCategory] = useState('Personal Information');
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [timeRemaining, setTimeRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isDeadlinePassed, setIsDeadlinePassed] = useState(false);
    const [isTimeDialogOpen, setIsTimeDialogOpen] = useState(false);
    const categories = useMemo(() =>
        [...new Set(formData.questions.map(q => q.category))],
        []
    );
    const [image, setImage] = useState('');
    const [loading, setLoading] = useState(false);

    // Memoized category completion status
    const categoryCompletionStatus = useMemo(() => {
        const status = {};
        categories.forEach(category => {
            status[category] = formData.questions.some(question => {
                if (question.category !== category) return false;

                if (question.questions) {
                    // For nested questions
                    return question.questions.every(subQ =>
                        formResponses[`${question.id}_${subQ.name}`]?.trim()
                    );
                } else if (question.type === 'rating') {
                    // For rating questions
                    return Object.values(question.skills).flat().some(skill =>
                        formResponses[`${question.id}_${skill}`]
                    );
                } else if (question.type === 'links' && category === 'Portfolio') {
                    // For portfolio links
                    return question.profiles.some(profile =>
                        formResponses[`${question.id}_${profile.name}`]?.trim()
                    );
                } else {
                    // For regular questions
                    return !!formResponses[question.id]?.trim();
                }
            });
        });
        return status;
    }, [formResponses, categories]);

    // Update the progress calculation to be more accurate and handle edge cases
    const calculateProgress = useCallback(() => {
        let total = 0;
        let answered = 0;

        formData.questions.forEach(question => {
            if (question.questions) {
                // For nested questions (like Personal Information)
                question.questions.forEach(subQ => {
                    total++;
                    if (formResponses[`${question.id}_${subQ.name}`]?.trim()) {
                        answered++;
                    }
                });
            } else if (question.type === 'rating') {
                // For rating questions, count each skill
                const skills = Object.values(question.skills).flat();
                total += skills.length;
                skills.forEach(skill => {
                    if (formResponses[`${question.id}_${skill}`]) {
                        answered++;
                    }
                });
            } else if (question.type === 'links' && question.category === 'Portfolio') {
                // For portfolio links, only count if at least one link is provided
                const hasAnyLink = question.profiles.some(profile =>
                    formResponses[`${question.id}_${profile.name}`]?.trim()
                );
                total++;
                if (hasAnyLink) answered++;
            } else {
                // For regular questions
                total++;
                if (formResponses[question.id]?.trim()) {
                    answered++;
                }
            }
        });

        return total > 0 ? Math.round((answered / total) * 100) : 0;
    }, [formResponses]);

    // Replace the existing progress calculation with the new one
    const progress = useMemo(() => calculateProgress(), [calculateProgress]);

    // Form handling
    const handleInputChange = useCallback((questionId, value) => {
        setFormResponses(prev => ({ ...prev, [questionId]: value }));
    }, []);

    const handleRatingChange = useCallback((questionId, skill, value) => {
        setFormResponses(prev => ({
            ...prev,
            [`${questionId}_${skill}`]: value
        }));
    }, []);

    // Save to localStorage with debouncing
    useEffect(() => {
        setIsSaving(true);
        const timeout = setTimeout(() => {
            localStorage.setItem('inductionFormResponses', JSON.stringify(formResponses));
            setIsSaving(false);
            toast.success('Progress saved', { duration: 1000, position: 'bottom-right' });
        }, 1000);
        return () => clearTimeout(timeout);
    }, [formResponses]);

    // Update the countdown timer useEffect
    useEffect(() => {
        const calculateTimeRemaining = () => {
            // Set deadline to March 24, 2025, 10:00 PM
            const deadline = new Date('2025-03-24T22:00:00');
            const now = new Date();

            const difference = deadline.getTime() - now.getTime();

            if (difference <= 0) {
                setIsDeadlinePassed(true);
                return;
            }

            // Calculate remaining time components
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            setTimeRemaining({ days, hours, minutes, seconds });
        };

        // Initial calculation
        calculateTimeRemaining();

        // Update the countdown every second
        const timer = setInterval(calculateTimeRemaining, 1000);

        // Cleanup interval on component unmount
        return () => clearInterval(timer);
    }, []);

    // Update the useEffect for auth validation
    useEffect(() => {
        const validateAuth = async () => {
            setIsLoading(true);
            try {
                const userData = localStorage.getItem('user');
                if (!userData) {
                    router.push('/auth/Login');
                    return;
                }

                const user = JSON.parse(userData);
                const token = user.token;

                if (!token) {
                    router.push('/auth/Login');
                    return;
                }

                // Check if user has already filled the induction form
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

                    if (inductionResponse.data.success) {
                        // User has already filled the form, redirect to dashboard
                        toast.info('You have already submitted the induction form');
                        router.push('/joinus/dashboard');
                        return;
                    }
                } catch (error) {
                    // If error is not "No induction form found", handle it
                    if (error.response?.data?.message !== 'No induction form found for this student') {
                        console.error('Error checking induction status:', error);
                        toast.error('Failed to verify induction status. Please try again.');
                        router.push('/auth/Login');
                        return;
                    }
                }

                // Pre-fill form with user data
                setFormResponses(prev => ({
                    ...prev,
                    'q1_Name': user.name,
                    'q1_Branch': user.department,
                    'q1_Roll Number': user.urollno,
                    'q1_Semester': user.semester.toString(),
                }));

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

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            toast.error('Please upload an image file');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image size should be less than 5MB');
            return;
        }

        setLoading(true);
        try {
            // Create form data
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", "Avatar");
            formData.append("cloud_name", "dtuowpaep");

            // Upload to Cloudinary
            const response = await fetch(
                `https://api.cloudinary.com/v1_1/dtuowpaep/image/upload`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            if (!response.ok) {
                throw new Error('Failed to upload image');
            }

            const data = await response.json();
            if (!data.secure_url) {
                throw new Error('No image URL received');
            }

            setImage(data.secure_url);
            setFormResponses(prev => ({ ...prev, 'q1_Image': data.secure_url }));
            toast.success("Image uploaded successfully");
        } catch (error) {
            console.error('Image upload error:', error);
            toast.error(error.message || "Error uploading image");
            // Clear the file input
            e.target.value = '';
        } finally {
            setLoading(false);
        }
    };

    // Question rendering
    const renderNestedQuestions = useCallback((question) => (
        <div className="space-y-6">

            {question.questions.map((subQ, idx) => {
                const isDisabled = ['Name', 'Roll Number', 'Branch', 'Semester'].includes(subQ.name);

                return (
                    <div key={idx} className={cn(
                        "space-y-2",
                        "md:flex md:items-center md:gap-4",
                        "flex-col md:flex-row"
                    )}>
                        <Label
                            htmlFor={`${question.id}_${subQ.name}`}
                            className="text-sm md:text-base font-medium md:min-w-[120px]"
                        >
                            {subQ?.name}
                        </Label>
                        {subQ.name === 'Image' ? (
                            <div className="space-y-2 w-full">
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="w-7"
                                    disabled={loading}
                                />
                                {loading && (
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Uploading...
                                    </div>
                                )}
                                {image && (
                                    <div className="relative w-32 h-32 rounded-lg overflow-hidden border">
                                        <Image
                                            src={image}
                                            alt="Profile"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                            </div>
                        ) : subQ.type === 'textarea' ? (
                            <Textarea
                                id={`${question.id}_${subQ.name}`}
                                placeholder={subQ.placeholder}
                                value={formResponses[`${question.id}_${subQ.name}`] || ''}
                                onChange={(e) => handleInputChange(`${question.id}_${subQ.name}`, e.target.value)}
                                className="min-h-[120px] resize-none w-full md:flex-1"
                                disabled={isDisabled}
                            />
                        ) : (
                            <Input
                                className="w-full md:w-[300px]"
                                id={`${question.id}_${subQ.name}`}
                                type={subQ.name.toLowerCase().includes('email') ? 'email' : 'text'}
                                placeholder={subQ.placeholder}
                                value={formResponses[`${question.id}_${subQ.name}`] || ''}
                                onChange={(e) => handleInputChange(`${question.id}_${subQ.name}`, e.target.value)}
                                disabled={isDisabled}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    ), [formResponses, handleInputChange, image, loading, handleImageUpload]);

    const renderRatingQuestion = useCallback((question) => (
        <div className="space-y-4">
            {Object.entries(question.skills).map(([category, skills]) => (
                <Card key={category} className="bg-muted/50">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm md:text-base">{category}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {skills.map(skill => (
                            <div key={skill} className="space-y-2 md:space-y-0 md:grid md:grid-cols-2 md:gap-4 md:items-center">
                                <Label
                                    htmlFor={`${question.id}_${skill}`}
                                    className="text-xs md:text-sm block md:inline"
                                >
                                    {skill}
                                </Label>
                                <div className="flex gap-1 md:gap-2">
                                    {question.rating_options.map(option => (
                                        <RatingButton
                                            key={option}
                                            option={option}
                                            active={formResponses[`${question.id}_${skill}`] === option}
                                            onClick={() => handleRatingChange(question.id, skill, option)}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            ))}
        </div>
    ), [formResponses, handleRatingChange]);

    const renderLinksQuestion = useCallback((question) => (
        <div className="space-y-4">
            {question.profiles.map(profile => (
                <div key={profile.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label
                            htmlFor={`${question.id}_${profile.name}`}
                            className="text-sm md:text-base font-medium"
                        >
                            {profile.name}
                        </Label>
                        {question.category === 'Portfolio' && (
                            <span className="text-xs text-muted-foreground">
                                Optional
                            </span>
                        )}
                    </div>
                    <Input
                        id={`${question.id}_${profile.name}`}
                        type="url"
                        placeholder={profile.linkformat || profile.placeholder}
                        value={formResponses[`${question.id}_${profile.name}`] || ''}
                        onChange={(e) => handleInputChange(`${question.id}_${profile.name}`, e.target.value)}
                        className={cn(
                            "w-full",
                            "transition-all duration-200",
                            formResponses[`${question.id}_${profile.name}`]?.trim() && "border-green-500"
                        )}
                    />
                </div>
            ))}
            {question.category === 'Portfolio' && (
                <p className="text-sm text-muted-foreground">
                    Please provide at least one portfolio link to proceed.
                </p>
            )}
        </div>
    ), [formResponses, handleInputChange]);

    // Add this before the return statement
    const renderQuestionInput = useCallback((question) => {
        if (question.questions) return renderNestedQuestions(question);
        switch (question.type) {
            case 'textarea':
                return <TextareaQuestion
                    question={question}
                    value={formResponses[question.id]}
                    onChange={(e) => handleInputChange(question.id, e.target.value)}
                />;
            case 'text':
                return <TextQuestion
                    question={question}
                    value={formResponses[question.id]}
                    onChange={(e) => handleInputChange(question.id, e.target.value)}
                />;
            case 'rating':
                return renderRatingQuestion(question);
            case 'links':
                return renderLinksQuestion(question);
            default:
                return null;
        }
    }, [formResponses, handleInputChange, renderNestedQuestions, renderRatingQuestion, renderLinksQuestion]);

    // Update the validateForm function to handle portfolio validation
    const validateForm = useCallback(() => {
        const currentQuestions = formData.questions.filter(q => q.category === currentCategory);
        let isValid = true;
        let missingFields = [];

        for (const question of currentQuestions) {
            if (question.questions) {
                // Check nested questions
                for (const subQ of question.questions) {
                    const response = formResponses[`${question.id}_${subQ.name}`];
                    if (!response || response.trim() === '') {
                        isValid = false;
                        missingFields.push(subQ.name);
                    }
                }
            } else if (question.type === 'rating') {
                // For rating questions, check if at least one skill is rated
                const hasAnyRating = Object.values(question.skills).flat().some(skill =>
                    formResponses[`${question.id}_${skill}`]
                );
                if (!hasAnyRating) {
                    isValid = false;
                    missingFields.push('Skills Rating');
                }
            } else if (question.type === 'links' && question.category === 'Portfolio') {
                // For portfolio, check if at least one link is provided
                const hasAnyLink = question.profiles.some(profile =>
                    formResponses[`${question.id}_${profile.name}`]?.trim()
                );
                if (!hasAnyLink) {
                    isValid = false;
                    missingFields.push('At least one portfolio link');
                }
            } else {
                // Check regular questions
                const response = formResponses[question.id];
                if (!response || response.trim() === '') {
                    isValid = false;
                    missingFields.push(question.question || 'Required field');
                }
            }
        }

        if (!isValid) {
            toast.error(
                <div>
                    <p>Please fill in all required fields:</p>
                    <ul className="list-disc pl-4 mt-2">
                        {missingFields.slice(0, 3).map((field, i) => (
                            <li key={i} className="text-sm">{field}</li>
                        ))}
                        {missingFields.length > 3 && (
                            <li className="text-sm">...and {missingFields.length - 3} more</li>
                        )}
                    </ul>
                </div>,
                {
                    duration: 4000,
                    position: 'bottom-right',
                }
            );
        }

        return isValid;
    }, [currentCategory, formResponses]);

    // Add this function after the validateForm function
    const validateCategory = useCallback((targetCategory) => {
        // Allow moving backwards without validation
        const targetIndex = categories.indexOf(targetCategory);
        const currentIndex = categories.indexOf(currentCategory);
        if (targetIndex < currentIndex) return true;

        // Get all categories up to the target one
        const categoriesToValidate = categories.slice(0, targetIndex);

        for (const category of categoriesToValidate) {
            const categoryQuestions = formData.questions.filter(q => q.category === category);

            for (const question of categoryQuestions) {
                if (question.questions) {
                    // Check nested questions
                    for (const subQ of question.questions) {
                        const response = formResponses[`${question.id}_${subQ.name}`];
                        if (!response || response.trim() === '') {
                            toast.error(
                                <div>
                                    <p>Please complete the &quot;{category}&quot; section first</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Missing: {subQ.name}
                                    </p>
                                </div>,
                                { duration: 3000 }
                            );
                            return false;
                        }
                    }
                } else if (question.type === 'rating') {
                    // Check if at least one skill is rated
                    const hasAnyRating = Object.values(question.skills).flat().some(skill =>
                        formResponses[`${question.id}_${skill}`]
                    );
                    if (!hasAnyRating) {
                        toast.error(
                            <div>
                                <p>Please complete the &quot;{category}&quot; section first</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Missing: Skills Rating
                                </p>
                            </div>,
                            { duration: 3000 }
                        );
                        return false;
                    }
                } else if (question.type === 'links') {
                    // Check if required links are provided
                    const requiredProfiles = question.profiles.filter(p => !p.optional);
                    for (const profile of requiredProfiles) {
                        const response = formResponses[`${question.id}_${profile.name}`];
                        if (!response || response.trim() === '') {
                            toast.error(
                                <div>
                                    <p>Please complete the &quot;{category}&quot; section first</p>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Missing: {profile.name}
                                    </p>
                                </div>,
                                { duration: 3000 }
                            );
                            return false;
                        }
                    }
                } else {
                    // Check regular questions
                    const response = formResponses[question.id];
                    if (!response || response.trim() === '') {
                        toast.error(
                            <div>
                                <p>Please complete the &quot;{category}&quot; section first</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Missing: {question.question || 'Required field'}
                                </p>
                            </div>,
                            { duration: 3000 }
                        );
                        return false;
                    }
                }
            }
        }

        return true;
    }, [categories, currentCategory, formResponses]);

    // Add this new function to check if device is mobile
    const isMobileDevice = () => {
        if (typeof window === 'undefined') return false;
        return window.innerWidth <= 768;
    };

    // Update the desktop progress display
    const DesktopProgress = () => (
        <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight">Form Progress</h2>
            <div className="space-y-2">
                <div className="relative h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div
                        className={cn(
                            "h-full transition-all duration-300 ease-in-out rounded-full",
                            progress === 100 ? "bg-green-500" : "bg-primary"
                        )}
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="flex items-center justify-between text-sm">
                    <p className="text-muted-foreground flex items-center gap-2">
                        <span className={cn(
                            "transition-all duration-500",
                            progress === 100 && "text-green-500 font-medium"
                        )}>
                            {progress}% Complete
                        </span>
                        {progress === 100 && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                    </p>
                    {isSaving && (
                        <p className="text-muted-foreground flex items-center gap-1">
                            <Save className="h-3 w-3 animate-pulse" />
                            Saving...
                        </p>
                    )}
                </div>
            </div>
        </div>
    );

    // Update the mobile progress header component
    const MobileProgressHeader = () => {
        const currentProgress = calculateProgress();
        const currentIndex = categories.indexOf(currentCategory);
        const totalCategories = categories.length;

        return (
            <div className={cn(
                "md:hidden",
                "sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
                "border-b"
            )}>
                <div className="px-4 py-3 space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <h2 className="text-sm font-medium">{currentCategory}</h2>
                            <span className="text-xs bg-muted px-2 py-1 rounded-full">
                                {currentIndex + 1}/{totalCategories}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className={cn(
                                "text-xs font-medium",
                                currentProgress === 100 ? "text-green-500" : "text-muted-foreground"
                            )}>
                                {currentProgress}%
                            </span>
                            {isSaving && (
                                <Save className="h-3 w-3 animate-pulse text-muted-foreground" />
                            )}
                        </div>
                    </div>
                    <div className="relative h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div
                            className={cn(
                                "h-full transition-all duration-300 ease-in-out rounded-full",
                                currentProgress === 100 ? "bg-green-500" : "bg-primary"
                            )}
                            style={{ width: `${currentProgress}%` }}
                        />
                    </div>
                    <div className="flex items-center justify-between pt-1">
                        <CountdownTimer
                            timeRemaining={timeRemaining}
                            onClick={() => setIsTimeDialogOpen(true)}
                        />
                    </div>
                </div>
            </div>
        );
    };

    const handleSubmitForm = async () => {
        try {
            // Get user data from localStorage
            const userData = localStorage.getItem('user');
            if (!userData) {
                toast.error('Please login to submit the form');
                router.push('/auth/Login');
                return;
            }

            const user = JSON.parse(userData);
            // console.log(user.token);

            const token = user.token;

            // Transform form responses into the required format
            const formattedData = {
                personalInfo: {
                    name: formResponses['q1_Name'],
                    rollNumber: formResponses['q1_Roll Number'],
                    branch: formResponses['q1_Branch'],
                    semester: formResponses['q1_Semester'],
                    email: formResponses['q1_Email'],
                    phone: formResponses['q1_Phone'],
                    introduction: formResponses['q1_Brief Introduction'],
                    strengths: formResponses['q2'],
                    weaknesses: formResponses['q3'],
                    achievements: formResponses['q7'],
                    image: formResponses['q1_Image'] || ''
                },
                skills: {
                    designMultimedia: Object.entries(formResponses)
                        .filter(([key, value]) => key.startsWith('q4_') &&
                            formData.questions[3].skills['Design & Multimedia'].includes(key.replace('q4_', '')))
                        .map(([key, value]) => ({
                            skill: key.replace('q4_', ''),
                            rating: value
                        })),
                    programmingTech: Object.entries(formResponses)
                        .filter(([key, value]) => key.startsWith('q4_') &&
                            formData.questions[3].skills['Programming & Tech'].includes(key.replace('q4_', '')))
                        .map(([key, value]) => ({
                            skill: key.replace('q4_', ''),
                            rating: value
                        })),
                    contentWriting: Object.entries(formResponses)
                        .filter(([key, value]) => key.startsWith('q4_') &&
                            formData.questions[3].skills['Content & Writing'].includes(key.replace('q4_', '')))
                        .map(([key, value]) => ({
                            skill: key.replace('q4_', ''),
                            rating: value
                        })),
                    additionalSkills: Object.entries(formResponses)
                        .filter(([key, value]) => key.startsWith('q4_') &&
                            formData.questions[3].skills['Additional Skills'].includes(key.replace('q4_', '')))
                        .map(([key, value]) => ({
                            skill: key.replace('q4_', ''),
                            rating: value
                        }))
                },
                portfolio: {
                    github: formResponses['q5_Github'],
                    codechef: formResponses['q5_Codechef'],
                    codeforces: formResponses['q5_Codeforces'],
                    leetcode: formResponses['q5_Leetcode'],
                    project1: formResponses['q5_Project1'],
                    project2: formResponses['q5_Project2'],
                    videoEditingProject: formResponses['q5_Any Video Editing Project'],
                    otherLinks: formResponses['q5_Other']
                },
                mmmutReso: {
                    whyInduct: formResponses['q6'],
                    inspiration: formResponses['q8'],
                    suggestedChanges: formResponses['q9'],
                    expectations: formResponses['q15'],
                    thoughts: formResponses['q17']
                },
                personality: {
                    teamExperience: formResponses['q10'],
                    conflictResolution: formResponses['q11'],
                    teamBonding: formResponses['q12'],
                    feedbackResponse: formResponses['q13'],
                    timeManagement: formResponses['q14'],
                    otherSocieties: formResponses['q16']
                }
            };

            // Submit the form data
            const response = await axios.post(
                `https://erp-back.vercel.app/api/induction/submit/${user._id}`,
                formattedData,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.data.success) {
                toast.success('Form submitted successfully!');
                // Clear form data from localStorage
                localStorage.removeItem('inductionFormResponses');
                // Redirect to home page or confirmation page
                router.push('/');
            } else {
                throw new Error(response.data.message || 'Failed to submit form');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error(error.response?.data?.message || 'Failed to submit form. Please try again.');
        }
    };

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    // If deadline is passed, render the form closed message
    if (isDeadlinePassed) {
        return <FormClosedMessage />;
    }

    return (
        <div className={cn(
            "flex h-[calc(100vh-4rem)] bg-background",
            "md:flex-row", // Desktop: side by side layout
            "flex-col" // Mobile: stacked layout
        )}>
            {/* Countdown Dialog */}
            <CountdownDialog
                isOpen={isTimeDialogOpen}
                onClose={() => setIsTimeDialogOpen(false)}
                timeRemaining={timeRemaining}
            />

            {/* Sidebar - Hidden on mobile by default */}
            <div className={cn(
                "w-72 border-r bg-card/50 backdrop-blur-sm",
                "hidden md:block" // Hide on mobile, show on desktop
            )}>
                <div className="p-6 space-y-6">
                    <DesktopProgress />
                    <ScrollArea className="h-[calc(100vh-14rem)]">
                        <div className="space-y-1 pr-4">
                            {categories.map((category) => (
                                <CategoryButton
                                    key={category}
                                    category={category}
                                    hasAnswers={categoryCompletionStatus[category]}
                                    isCurrent={currentCategory === category}
                                    onClick={() => setCurrentCategory(category)}
                                    validateCategory={validateCategory}
                                />
                            ))}
                        </div>
                    </ScrollArea>
                </div>
            </div>

            {/* Mobile Progress Header */}
            <MobileProgressHeader />

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className={cn(
                    "container mx-auto",
                    "md:max-w-4xl md:py-8 md:px-6", // Desktop padding
                    "px-4 py-4" // Mobile padding
                )}>
                    <div className="space-y-6">
                        {/* Title - Simplified for mobile */}
                        <div className={cn(
                            "md:flex md:items-center md:justify-between",
                            "space-y-2 md:space-y-0"
                        )}>
                            <div>
                                <h1 className={cn(
                                    "font-bold tracking-tight",
                                    "md:text-3xl md:mb-1", // Desktop size
                                    "text-xl" // Mobile size
                                )}>
                                    Reso Induction Form 2025
                                </h1>
                                <p className="text-sm text-muted-foreground md:text-base">
                                    Fill in the details below to proceed
                                </p>
                            </div>

                            {/* Countdown Timer */}
                            <div className="flex items-center gap-2">
                                <CountdownTimer
                                    timeRemaining={timeRemaining}
                                    onClick={() => setIsTimeDialogOpen(true)}
                                />
                                <Button
                                    variant="outline"
                                    className="gap-2 hidden md:flex"
                                    onClick={() => {
                                        if (window.confirm('Are you sure you want to reset the form? All progress will be lost.')) {
                                            localStorage.removeItem('inductionFormResponses');
                                            setFormResponses({});
                                            toast.success('Form reset successfully');
                                        }
                                    }}
                                >
                                    <RotateCcw className="h-4 w-4" />
                                    Reset Form
                                </Button>
                            </div>
                        </div>

                        {/* Questions */}
                        {formData.questions
                            .filter(q => q.category === currentCategory)
                            .map((question) => (
                                <Card
                                    key={question.id}
                                    className={cn(
                                        "transition-all duration-200",
                                        "hover:shadow-md",
                                        "border-muted/50",
                                        "group",
                                        "md:p-6", // Desktop padding
                                        "p-4" // Mobile padding
                                    )}
                                >
                                    {question.question && (
                                        <CardHeader className="md:px-6 px-4 py-3">
                                            <CardTitle className={cn(
                                                "group-hover:text-primary transition-colors",
                                                "md:text-xl", // Desktop size
                                                "text-lg" // Mobile size
                                            )}>
                                                {question.question}
                                            </CardTitle>
                                        </CardHeader>
                                    )}
                                    <CardContent className={cn(
                                        !question.question && "pt-4",
                                        "transition-all duration-200",
                                        "md:px-6", // Desktop padding
                                        "px-4" // Mobile padding
                                    )}>
                                        {renderQuestionInput(question)}
                                    </CardContent>
                                </Card>
                            ))}

                        {/* Navigation Buttons */}
                        <div className={cn(
                            "flex justify-between pt-6",
                            " bottom-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
                            "border-t md:border-t-0",
                            "p-4 md:p-0"
                        )}>
                            <Button
                                variant="outline"
                                className="gap-2"
                                onClick={() => {
                                    const currentIndex = categories.indexOf(currentCategory);
                                    if (currentIndex > 0) {
                                        setCurrentCategory(categories[currentIndex - 1]);
                                    }
                                }}
                                disabled={categories.indexOf(currentCategory) === 0}
                            >
                                <ChevronLeft className="h-4 w-4" />
                                <span className="hidden md:inline">Previous Section</span>
                            </Button>
                            <Button
                                className="gap-2"
                                onClick={async () => {
                                    if (validateForm()) {
                                        const currentIndex = categories.indexOf(currentCategory);
                                        if (currentIndex < categories.length - 1) {
                                            setCurrentCategory(categories[currentIndex + 1]);
                                        } else {
                                            // This is the final section, submit the form
                                            await handleSubmitForm();
                                        }
                                    }
                                }}
                            >
                                {categories.indexOf(currentCategory) === categories.length - 1
                                    ? 'Submit'
                                    : (
                                        <>
                                            <span className="hidden md:inline">Next Section</span>
                                            <span className="md:hidden">Next</span>
                                            <ChevronRight className="h-4 w-4" />
                                        </>
                                    )
                                }
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InductionForm;