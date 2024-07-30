import Image from "next/image";
import Hero from "@/components/web/Hero";
import Navbar from "@/components/web/Navbar";
import Testimonials from "@/components/web/Testimonials";
import Crousal1 from "@/components/web/Crousal";

export default function Home() {
  return (
    <>
      <Hero />
      <Testimonials />
      <Crousal1 />
    </>
  );
}
