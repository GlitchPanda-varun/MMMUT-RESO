"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Info from "../components/web/Info";
import About from "../components/web/About";
import Testimonials from "../components/web/Testimonials";
import Footer from "../components/web/Footer";
import jwt_decode from "jwt-decode";

export default function Home() {
  const router = useRouter();

  return (
    <>
      <Info />
      <About />
      <Testimonials />
      <Footer />
    </>
  );
}
