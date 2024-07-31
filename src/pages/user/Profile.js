import React, { useEffect, useState } from "react";
import Navbar from "@/components/web/Navbar";
import "../../app/globals.css";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Helmet } from "react-helmet";
import axios from "axios";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const userData = localStorage.getItem("user");
      if (userData) {
        setUser(JSON.parse(userData));
      }
    };

    fetchData();
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Helmet>
        <title>{user.name}'s Profile</title>
        <meta name="description" content="User Profile Page" />
      </Helmet>
      <Navbar></Navbar>
      <div className="w-full max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="w-24 mt-12 h-24">
              <AvatarImage />
              <AvatarFallback>{user.avatar}</AvatarFallback>
            </Avatar>
            <div className="text-center space-y-1">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground">University Student</p>
              <p className="text-muted-foreground">Session: {user.session}</p>
              <p className="text-muted-foreground">
                Roll Number: {user.urollno}
              </p>
              <p className="text-muted-foreground">Semester: {user.semester}</p>
            </div>
            <p className="text-muted-foreground max-w-md font-semibold text-center">
              MADAN MOHAN MALVIYA UNIVERSITY OF TECHNOLOGY
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            <Card>
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <div className="flex items-center gap-2">
                  <span>Email: {user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span prefetch={false}>
                    Email Verification:{" "}
                    {user.isEmailVerified ? "Done" : "Not Done"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span>Department: {user.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Father's Name: {user.fathername}</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Courses</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <div className="flex items-center gap-2">
                  <div className="bg-primary rounded-full px-3 py-1 text-xs text-primary-foreground">
                    {user.course}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
