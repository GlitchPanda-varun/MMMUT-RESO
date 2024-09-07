"use client";
import { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = [
    {
      avatar: "/images/feedback1.jpg",
      name: "Tejas Vishwakarma",
      title: "B.Tech, I.T. 2023-2027",
      feedback:
        "As a second-year IT student at MMMUT, RESO has been invaluable to my studies. It provides easy access to previous year question papers, lectures, and notes, all of which have streamlined my study process. The user-friendly design makes finding resources simple, and the clear, detailed materials have greatly improved my understanding.",
    },
    {
      avatar: "/images/feedback2.jpg",
      name: "Satish Pandey",
      title: "MCA, 2023-2025",
      feedback:
        "Your website is fantastic-engaging, informative, and easy to navigate. The content is always up-to-date and well-researched, providing valuable insights on various topics. I appreciate your dedication to sharing knowledge and maintaining high quality.",
    },
    {
      avatar: "/images/feedback.jpg",
      name: "Ayush Gupta",
      title: "B.Tech, I.T. 2023-2027",
      feedback:
        "I love this website for its accessibility and affordability of notes and previous year questions, especially during exams. It saves time by providing all study materials in one place. With great content quality and a user-friendly design, it's a go-to resource for most students.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, 7000); // Changed to 7000ms (7 seconds)

    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <section className="w-full">
      <div className="container px-4 md:px-6 py-4">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Testimonials
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              See our testimonials and feedback from our users
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <Carousel className="relative">
            <CarouselContent>
              {items.map((item, index) => (
                <CarouselItem
                  key={index}
                  className={`${
                    index === activeIndex
                      ? "block animate-[fade-in_0.5s_ease-out]"
                      : "hidden"
                  }`}
                >
                  <div className="flex flex-col items-center justify-center space-y-4 p-6 sm:p-8 shadow-lg rounded-lg">
                    <Avatar className="w-12 h-12 sm:w-16 sm:h-16 ring-4 ring-background">
                      <AvatarImage src={item.avatar} alt={item.name} />
                      <AvatarFallback>{item.name[0]}</AvatarFallback>
                    </Avatar>
                    <blockquote className="text-lg font-semibold leading-snug sm:text-xl">
                      {item.feedback}
                    </blockquote>
                    <div className="space-y-1">
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.title}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-background p-2 shadow-md transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
              onClick={() =>
                setActiveIndex((prevIndex) =>
                  prevIndex === 0 ? items.length - 1 : prevIndex - 1
                )
              }
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </CarouselPrevious>
            <CarouselNext
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-background p-2 shadow-md transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
              onClick={() =>
                setActiveIndex((prevIndex) => (prevIndex + 1) % items.length)
              }
            >
              <ChevronRightIcon className="h-6 w-6" />
            </CarouselNext>
          </Carousel>
        </div>
      </div>
    </section>
  );
}

function ChevronLeftIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
