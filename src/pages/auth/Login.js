import Navbar from "@/components/web/Navbar";
import React, { useState } from "react";
import "../../app/globals.css";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";
import axios from "axios";
import { ClipLoader, ClimbingBoxLoader } from "react-spinners";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [urollno, seturollno] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "https://backend.mmmut.xyz/api/student/login",
        {
          urollno,
          password,
        }
      );

      const { success, message, user } = response.data;

      if (success) {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", user.token);
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("userName", user.name);
        toast.success(message);
        router.push("/");
        setLoading(false);
      } else {
        toast.error(message);
        setLoading(false);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>MMMUT XYZ Login</title>
        <meta name="description" content="Authentication" />
      </Helmet>
      <Navbar></Navbar>
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <Card className="w-full max-w-sm mx-auto p-4">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
              <ClimbingBoxLoader color="#4A90E2" size={50} />
            </div>
          )}
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Login</CardTitle>
            <CardDescription>
              Enter your University RollNo and password to login to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="Rollno">University Roll No</Label>
                <Input
                  id="urollno"
                  type="integer"
                  placeholder="202..."
                  required
                  value={urollno}
                  onChange={(e) => seturollno(e.target.value)}
                />
              </div>
              <div className="space-y-2 relative">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-1 right-0 flex items-center px-4 text-gray-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <ToastContainer />
    </>
  );
};

export default Login;
