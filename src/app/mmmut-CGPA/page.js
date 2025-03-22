"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Calculator, GraduationCap, Plus, School, Trash2 } from "lucide-react";
import Head from 'next/head';

export default function SGPA_CGPA_Calculator() {
    const [subjects, setSubjects] = useState([{ credits: "", gp: "" }]);
    const [semesters, setSemesters] = useState([""]);
    const [sgpa, setSGPA] = useState(null);
    const [cgpa, setCGPA] = useState(null);

    const addSubject = () => {
        setSubjects([...subjects, { credits: "", gp: "" }]);
    };

    const addSemester = () => {
        setSemesters([...semesters, ""]);
    };

    const handleSubjectChange = (index, field, value) => {
        const updatedSubjects = [...subjects];
        updatedSubjects[index][field] = value;
        setSubjects(updatedSubjects);
    };

    const handleSemesterChange = (index, value) => {
        const updatedSemesters = [...semesters];
        updatedSemesters[index] = value;
        setSemesters(updatedSemesters);
    };

    const calculateSGPA = () => {
        let totalCredits = 0, totalGradePoints = 0;
        subjects.forEach(({ credits, gp }) => {
            const credit = parseFloat(credits);
            const gradePoint = parseFloat(gp);
            if (!isNaN(credit) && !isNaN(gradePoint)) {
                totalCredits += credit;
                totalGradePoints += credit * gradePoint;
            }
        });
        setSGPA(totalCredits ? (totalGradePoints / totalCredits).toFixed(2) : "0.00");
    };

    const calculateCGPA = () => {
        let totalSGPA = 0;
        let validSemesters = 0;
        semesters.forEach((sgpa) => {
            const sgpaValue = parseFloat(sgpa);
            if (!isNaN(sgpaValue)) {
                totalSGPA += sgpaValue;
                validSemesters++;
            }
        });
        setCGPA(validSemesters ? (totalSGPA / validSemesters).toFixed(2) : "0.00");
    };

    const removeSubject = (indexToRemove) => {
        if (subjects.length > 1) {
            setSubjects(subjects.filter((_, index) => index !== indexToRemove));
        }
    };

    const removeSemester = (indexToRemove) => {
        if (semesters.length > 1) {
            setSemesters(semesters.filter((_, index) => index !== indexToRemove));
        }
    };

    return (
        <>
            <Head>
                <title>MMMUT CGPA Calculator | Calculate Your SGPA and CGPA</title>
                <meta name="description" content="Calculate your SGPA and CGPA for MMMUT (Madan Mohan Malaviya University of Technology) easily with our free calculator. Get accurate results instantly." />
                <meta name="keywords" content="MMMUT, CGPA calculator, SGPA calculator, GPA calculation, MMMUT grade calculator" />
                <meta name="robots" content="index, follow" />
                <meta property="og:title" content="MMMUT CGPA Calculator" />
                <meta property="og:description" content="Calculate your MMMUT SGPA and CGPA instantly with our free calculator." />
                <meta property="og:type" content="website" />
            </Head>

            <div className="container mx-auto p-6 max-w-3xl">
                <div className="text-center mb-8">

                    <h1 className="text-4xl font-bold mb-2">MMMUT CGPA Calculator</h1>
                    <p className="text-muted-foreground">Calculate your academic performance with precision</p>
                </div>

                <Tabs defaultValue="sgpa" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-8">
                        <TabsTrigger value="sgpa" className="flex items-center gap-2">
                            <Calculator className="w-4 h-4" />
                            SGPA Calculator
                        </TabsTrigger>
                        <TabsTrigger value="cgpa" className="flex items-center gap-2">
                            <School className="w-4 h-4" />
                            CGPA Calculator
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="sgpa">
                        <Card className="border-t-4 border-t-primary">
                            <CardContent className="p-6 space-y-6">
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-semibold flex items-center gap-2">
                                        <Calculator className="w-6 h-6 text-primary" />
                                        Calculate Semester GPA
                                    </h2>
                                    <p className="text-muted-foreground">
                                        Enter the credits and grade points for each subject to calculate your SGPA
                                    </p>
                                </div>

                                {subjects.map((subject, index) => (
                                    <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-4 items-end">
                                        <div className="space-y-2">
                                            <Label htmlFor={`credits-${index}`}>Subject {index + 1} Credits</Label>
                                            <Input
                                                id={`credits-${index}`}
                                                type="number"
                                                placeholder="Enter credits"
                                                value={subject.credits}
                                                onChange={(e) => handleSubjectChange(index, "credits", e.target.value)}
                                                className="focus-visible:ring-primary"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor={`gp-${index}`}>Grade Points</Label>
                                            <Input
                                                id={`gp-${index}`}
                                                type="number"
                                                placeholder="Enter grade points"
                                                value={subject.gp}
                                                onChange={(e) => handleSubjectChange(index, "gp", e.target.value)}
                                                className="focus-visible:ring-primary"
                                            />
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => removeSubject(index)}
                                            disabled={subjects.length === 1}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))}

                                <div className="flex gap-4">
                                    <Button variant="outline" onClick={addSubject} className="flex items-center gap-2">
                                        <Plus className="w-4 h-4" />
                                        Add Subject
                                    </Button>
                                    <Button onClick={calculateSGPA} className="flex-1">Calculate SGPA</Button>
                                </div>

                                {sgpa && (
                                    <div className="mt-6 p-6 bg-primary/5 rounded-lg text-center">
                                        <p className="text-2xl font-bold text-primary">Your SGPA: {sgpa}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="cgpa">
                        <Card className="border-t-4 border-t-primary">
                            <CardContent className="p-6 space-y-6">
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-semibold flex items-center gap-2">
                                        <School className="w-6 h-6 text-primary" />
                                        Calculate Cumulative GPA
                                    </h2>
                                    <p className="text-muted-foreground">
                                        Enter your SGPA for each semester to calculate your CGPA
                                    </p>
                                </div>

                                <div className="grid gap-4">
                                    {semesters.map((sgpa, index) => (
                                        <div key={index} className="grid grid-cols-[1fr_auto] gap-4 items-end">
                                            <div className="space-y-2">
                                                <Label htmlFor={`sem-${index}`}>Semester {index + 1} SGPA</Label>
                                                <Input
                                                    id={`sem-${index}`}
                                                    type="number"
                                                    placeholder="Enter SGPA"
                                                    value={sgpa}
                                                    onChange={(e) => handleSemesterChange(index, e.target.value)}
                                                    className="focus-visible:ring-primary"
                                                />
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeSemester(index)}
                                                disabled={semesters.length === 1}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <Button variant="outline" onClick={addSemester} className="flex items-center gap-2">
                                        <Plus className="w-4 h-4" />
                                        Add Semester
                                    </Button>
                                    <Button onClick={calculateCGPA} className="flex-1">Calculate CGPA</Button>
                                </div>

                                {cgpa && (
                                    <div className="mt-6 p-6 bg-primary/5 rounded-lg text-center">
                                        <p className="text-2xl font-bold text-primary">Your CGPA: {cgpa}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>


            </div>
        </>
    );
}
