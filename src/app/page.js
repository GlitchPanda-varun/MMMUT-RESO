"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Info from "@/components/web/Info";
import About from "@/components/web/About";
import Testimonials from "@/components/web/Testimonials";
import Footer from "@/components/web/Footer";
import jwt_decode from "jwt-decode";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token"); // Check if the token is available

    if (token) {
      try {
        const decoded = jwt_decode(token); // Decode the token to get expiration time
        const isExpired = decoded.exp * 100000 < Date.now(); // Check if the token is expired

        if (isExpired) {
          // If token is expired, redirect to login
          localStorage.removeItem("token"); // Optionally remove the expired token
          router.push("/auth/login");
        }
      } catch (error) {
        console.error("Token decoding failed:", error);
        localStorage.removeItem("token"); // Remove token on decode error
      }
    }
  }, [router]);

  return (
    <>
      <Info />
      <About />
      <Testimonials />
      <Footer />
    </>
  );
}
