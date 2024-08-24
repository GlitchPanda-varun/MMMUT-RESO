import Image from "next/image";
import Hero from "@/components/web/Hero";
import Navbar from "@/components/web/Navbar";
import Testimonials from "@/components/web/Testimonials";
import About from "@/components/web/About";
import Footer from "@/components/web/Footer";
import Placement from "@/components/web/Placement";
export default function Home() {
  return (
    <>
      <Hero />
      <About/>
      <Testimonials />
   <Footer/>
    </>
  );
}
