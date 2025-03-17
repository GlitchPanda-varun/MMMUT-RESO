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
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, CheckCircle2, ChevronRight, ChevronLeft, Save, RotateCcw, AlertCircle } from "lucide-react";
import Image from 'next/image';

// Memoized components for different question types
const RatingButton = React.memo(({ option, active, onClick }) => (
    <Button
        type="button"
        size="sm"
        variant={active ? "default" : "outline"}
        onClick={onClick}
        className={cn(
            "flex-1 transition-all duration-200 hover:scale-105",
            active && "ring-2 ring-offset-2 ring-primary bg-primary/90 hover:bg-primary"
        )}
    >
        {option}
    </Button>
));
RatingButton.displayName = 'RatingButton';

const CategoryButton = React.memo(({ category, hasAnswers, isCurrent, onClick }) => (
    <Button
        variant="ghost"
        className={cn(
            "w-full justify-start text-left font-normal transition-all duration-200",
            isCurrent && "bg-accent/50 font-medium",
            "hover:bg-accent/30"
        )}
        onClick={onClick}
    >
        <div className="flex items-center w-full justify-between">
            <div className="flex items-center">
                <div className={cn(
                    "h-2 w-2 rounded-full mr-2 transition-all duration-300",
                    hasAnswers ? "bg-green-500 scale-110" : "bg-gray-300"
                )} />
                {category}
            </div>
            {hasAnswers && <CheckCircle2 className="h-4 w-4 text-green-500" />}
        </div>
    </Button>
));
CategoryButton.displayName = 'CategoryButton';

const TextQuestion = React.memo(({ question, value, onChange }) => (
    <div className="space-y-2">

        <Input
            id={question.id}
            type="text"
            placeholder={question.placeholder}
            value={value || ''}
            onChange={onChange}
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

const InductionForm = () => {
    const [formResponses, setFormResponses] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('inductionFormResponses');
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });
    const [currentCategory, setCurrentCategory] = useState('Personal Information');
    const [isSaving, setIsSaving] = useState(false);
    const categories = useMemo(() =>
        [...new Set(formData.questions.map(q => q.category))],
        []
    );

    // Memoized category completion status
    const categoryCompletionStatus = useMemo(() => {
        const status = {};
        categories.forEach(category => {
            status[category] = formData.questions.some(question =>
                question.category === category &&
                (question.type === 'rating'
                    ? Object.keys(formResponses).some(key =>
                        key.startsWith(`${question.id}_`) && formResponses[key]
                    )
                    : !!formResponses[question.id])
            );
        });
        return status;
    }, [formResponses, categories]);

    // Progress calculation
    const progress = useMemo(() => {
        const total = formData.questions.reduce((acc, question) => {
            if (question.questions) return acc + question.questions.length;
            if (question.type === 'rating') return acc + Object.values(question.skills).flat().length;
            return acc + 1;
        }, 0);

        const answered = formData.questions.reduce((acc, question) => {
            if (question.questions) {
                return acc + question.questions.filter(subQ =>
                    formResponses[`${question.id}_${subQ.name}`]).length;
            }
            if (question.type === 'rating') {
                return acc + Object.keys(formResponses).filter(key =>
                    key.startsWith(`${question.id}_`) && formResponses[key]).length;
            }
            return acc + (formResponses[question.id] ? 1 : 0);
        }, 0);

        return (answered / total) * 100;
    }, [formResponses]);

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

    // Question rendering
    const renderNestedQuestions = useCallback((question) => (
        <div className="space-y-6">
            <Button variant="outline" className="gap-2">
                <Image src="/images/logo.png" alt="logo" width={20} height={20} />
                <p>
                    Reso
                </p>
            </Button>
            {question.questions.map((subQ, idx) => (
                <div key={idx} className="space-y-2 flex items-center gap-4">
                    <Label htmlFor={`${question.id}_${subQ.name}`} className="text-base font-medium">
                        {subQ?.name}
                    </Label>
                    {subQ.type === 'textarea' ? (
                        <Textarea
                            id={`${question.id}_${subQ.name}`}
                            placeholder={subQ.placeholder}
                            value={formResponses[`${question.id}_${subQ.name}`] || ''}
                            onChange={(e) => handleInputChange(`${question.id}_${subQ.name}`, e.target.value)}
                            className="min-h-[120px] resize-none"
                        />
                    ) : (
                        <Input className="w-[300px]"
                            id={`${question.id}_${subQ.name}`}
                            type={subQ.name.toLowerCase().includes('email') ? 'email' : 'text'}
                            placeholder={subQ.placeholder}
                            value={formResponses[`${question.id}_${subQ.name}`] || ''}
                            onChange={(e) => handleInputChange(`${question.id}_${subQ.name}`, e.target.value)}
                        />
                    )}
                </div>
            ))}

        </div>
    ), [formResponses, handleInputChange]);

    const renderRatingQuestion = useCallback((question) => (
        <div className="space-y-6">
            {Object.entries(question.skills).map(([category, skills]) => (
                <Card key={category} className="bg-muted/50">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">{category}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {skills.map(skill => (
                            <div key={skill} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                                <Label htmlFor={`${question.id}_${skill}`} className="text-sm">
                                    {skill}
                                </Label>
                                <div className="flex gap-2">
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
                    <Label htmlFor={`${question.id}_${profile.name}`} className="text-base font-medium">
                        {profile.name}
                    </Label>
                    <Input
                        id={`${question.id}_${profile.name}`}
                        type="url"
                        placeholder={profile.linkformat || profile.placeholder}
                        value={formResponses[`${question.id}_${profile.name}`] || ''}
                        onChange={(e) => handleInputChange(`${question.id}_${profile.name}`, e.target.value)}
                    />
                </div>
            ))}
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

    // Main component return statement
    return (
        <div className="flex h-[calc(100vh-4rem)] bg-background">
            {/* Sidebar */}
            <div className="w-72 border-r bg-card/50 backdrop-blur-sm">
                <div className="p-6 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-xl font-semibold tracking-tight">Form Progress</h2>
                        <div className="space-y-1">
                            <Progress value={progress} className="h-2" />
                            <p className="text-sm text-muted-foreground flex items-center gap-2">
                                <span className={cn(
                                    "transition-all duration-500",
                                    progress === 100 && "text-green-500 font-medium"
                                )}>
                                    {Math.round(progress)}% Complete
                                </span>
                                {progress === 100 && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                            </p>
                        </div>
                    </div>

                    <ScrollArea className="h-[calc(100vh-14rem)]">
                        <div className="space-y-1 pr-4">
                            {categories.map((category) => (
                                <CategoryButton
                                    key={category}
                                    category={category}
                                    hasAnswers={categoryCompletionStatus[category]}
                                    isCurrent={currentCategory === category}
                                    onClick={() => setCurrentCategory(category)}
                                />
                            ))}
                        </div>
                    </ScrollArea>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="container max-w-4xl mx-auto py-8 px-6">
                    <div className="space-y-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight mb-1">
                                    Reso Induction Form 2025
                                </h1>
                                <p className="text-muted-foreground">
                                    Fill in the details below to proceed
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                {isSaving && (
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Save className="h-4 w-4 animate-pulse" />
                                        Saving...
                                    </div>
                                )}
                                <Button
                                    variant="outline"
                                    className="gap-2"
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

                        {formData.questions
                            .filter(q => q.category === currentCategory)
                            .map((question) => (
                                <Card
                                    key={question.id}
                                    className={cn(
                                        "transition-all duration-200",
                                        "hover:shadow-md",
                                        "border-muted/50",
                                        "group"
                                    )}
                                >
                                    {question.question && (
                                        <CardHeader>
                                            <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                                {question.question}
                                            </CardTitle>
                                        </CardHeader>
                                    )}
                                    <CardContent className={cn(
                                        !question.question && "pt-6",
                                        "transition-all duration-200"
                                    )}>
                                        {renderQuestionInput(question)}
                                    </CardContent>
                                </Card>
                            ))}

                        <div className="flex justify-between pt-6">
                            <Button
                                variant="outline"
                                className="gap-2"
                                onClick={() => {
                                    if (validateForm()) {
                                        const currentIndex = categories.indexOf(currentCategory);
                                        if (currentIndex > 0) {
                                            setCurrentCategory(categories[currentIndex - 1]);
                                        }
                                    }
                                }}
                                disabled={categories.indexOf(currentCategory) === 0}
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Previous Section
                            </Button>
                            <Button
                                className="gap-2"
                                onClick={() => {
                                    if (validateForm()) {
                                        const currentIndex = categories.indexOf(currentCategory);
                                        if (currentIndex < categories.length - 1) {
                                            setCurrentCategory(categories[currentIndex + 1]);
                                        } else {
                                            toast.success('Form completed! Thank you for your submission.');
                                        }
                                    }
                                }}
                            >
                                {categories.indexOf(currentCategory) === categories.length - 1
                                    ? 'Submit Form'
                                    : (
                                        <>
                                            Next Section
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