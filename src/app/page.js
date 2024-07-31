import Image from "next/image";
import Hero from "@/components/web/Hero";
import Navbar from "@/components/web/Navbar";
import Testimonials from "@/components/web/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Testimonials />
    </>
  );
}
