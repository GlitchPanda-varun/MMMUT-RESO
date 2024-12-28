import Navbar from "../../components/web/Navbar";
import React, { useState } from "react";
import "../../app/globals.css";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../components/ui/card";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Helmet } from "react-helmet";
import axios from "axios";
import { FadeLoader } from "react-spinners";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [urollno, setUrollno] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "https://backend.mmmut.xyz/api/student/login",
        { urollno, password }
      );

      const { success, message, user } = response.data;

      if (success) {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", user.token);
        localStorage.setItem("isLoggedIn", true);
        localStorage.setItem("userName", user.name);
        localStorage.setItem("userId", user._id);
        localStorage.setItem("isClubAdmin", user.isResoSocietyAdmin);

        toast.success(message);
        setTimeout(() => {
          router.push("/");
        }, 500);
      } else {
        toast.error("Invalid credentials. Please try again.");
      }
    } catch (error) {
      const errorMessage = error.response
        ? error.response.data.message || "Invalid credentials."
        : "Network error. Please check your connection.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>MMMUT Reso Login</title>
        <meta name="description" content="Authentication" />
      </Helmet>
      <Navbar />
      <div className="flex items-center p-2 justify-center min-h-screen bg-gray-100">
        <Card className="w-full max-w-sm mx-auto p-4">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
              <FadeLoader color="black" size={50} />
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
                <Label htmlFor="Rollno">University Roll No {"*"}</Label>
                <Input
                  id="urollno"
                  type="integer"
                  placeholder="20xxxxxxx"
                  required
                  value={urollno}
                  onChange={(e) => setUrollno(e.target.value)}
                />
              </div>
              <div className="space-y-2 relative">
                <Label htmlFor="password">Password</Label>
                <div className="flex">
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
                    className="absolute bottom-[8px] right-[5px] flex items-center text-gray-600"
                  >
                    {/* Eye icon SVG */}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
            <p className="flex py-2 justify-between items-center text-sm">
              <a
                className="text-blue-500 hover:underline"
                href="https://chat.whatsapp.com/H9wGIrHpIWH3z23cxcBbsJ"
              >
                Contact Us
              </a>
              <a
                className="text-blue-500 hover:underline"
                href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
              >
                Forgot Password?
              </a>
            </p>
          </CardContent>
        </Card>
      </div>
      <ToastContainer />
    </>
  );
};

export default Login;
