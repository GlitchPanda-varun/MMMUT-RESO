"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function Testimonials() {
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
              <CarouselItem>
                <div className="flex flex-col items-center justify-center space-y-4 p-6 sm:p-8 shadow-lg rounded-lg animate-[slide-in_0.5s_ease-out]">
                  <Avatar className="w-12 h-12 ring-4 ring-background">
                    <AvatarImage
                      src="/placeholder-user.jpg"
                      alt="Jules Winnfield"
                    />
                    <AvatarFallback>JW</AvatarFallback>
                  </Avatar>
                  <blockquote className="text-lg font-semibold leading-snug sm:text-xl">
                    "The customer service I received was exceptional. The\n
                    support team went above and beyond to address my\n
                    concerns."
                  </blockquote>
                  <div className="space-y-1">
                    <div className="font-semibold">Jules Winnfield</div>
                    <div className="text-sm text-muted-foreground">
                      CEO, Acme Inc
                    </div>
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem>
                <div className="flex flex-col items-center justify-center space-y-4 p-6 sm:p-8 shadow-lg rounded-lg animate-[slide-in_0.5s_ease-out]">
                  <Avatar className="w-12 h-12 ring-4 ring-background">
                    <AvatarImage
                      src="/placeholder-user.jpg"
                      alt="Mia Wallace"
                    />
                    <AvatarFallback>MW</AvatarFallback>
                  </Avatar>
                  <blockquote className="text-lg font-semibold leading-snug sm:text-xl">
                    "The platform has been a game-changer for our business.\n
                    The features are top-notch and the support is\n
                    unparalleled."
                  </blockquote>
                  <div className="space-y-1">
                    <div className="font-semibold">Mia Wallace</div>
                    <div className="text-sm text-muted-foreground">
                      CTO, Acme Corp
                    </div>
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem>
                <div className="flex flex-col items-center justify-center space-y-4 p-6 sm:p-8 shadow-lg rounded-lg animate-[slide-in_0.5s_ease-out]">
                  <Avatar className="w-12 h-12 ring-4 ring-background">
                    <AvatarImage
                      src="/placeholder-user.jpg"
                      alt="Vincent Vega"
                    />
                    <AvatarFallback>VV</AvatarFallback>
                  </Avatar>
                  <blockquote className="text-lg font-semibold leading-snug sm:text-xl">
                    "I was hesitant at first, but the onboarding process was\n
                    so smooth and the team was incredibly helpful. I'm so\n glad
                    I made the switch."
                  </blockquote>
                  <div className="space-y-1">
                    <div className="font-semibold">Vincent Vega</div>
                    <div className="text-sm text-muted-foreground">
                      Product Manager, Acme LLC
                    </div>
                  </div>
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-background p-2 shadow-md transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 animate-[slide-in-left_0.5s_ease-out]">
              <ChevronLeftIcon className="h-6 w-6" />
            </CarouselPrevious>
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-background p-2 shadow-md transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 animate-[slide-in-right_0.5s_ease-out]">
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
