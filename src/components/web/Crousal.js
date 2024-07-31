// "use client";

// import * as React from "react";
// import Autoplay from "embla-carousel-autoplay";

// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// const images = [
//   "https://www.mmmut.xyz/eventassets/1.jpeg",
//   //   "https://www.mmmut.xyz/eventassets/7.jpeg",
//   "https://www.mmmut.xyz/eventassets/8.jpeg",
//   "https://www.mmmut.xyz/eventassets/9.jpeg",
//   "https://www.mmmut.xyz/eventassets/6.jpeg",
//   "https://www.mmmut.xyz/eventassets/5.jpeg",
// ];

// export default function CarouselPlugin() {
//   const plugin = React.useRef(
//     Autoplay({ delay: 2000, stopOnInteraction: true })
//   );

//   return (
//     <>
//       <section
//         className="h-screen w-full p-2 text-white"
//         style={{
//           background: `rgb(7,18,18)`,
//           background: `linear-gradient(9deg, rgba(7,18,18,1) 0%, rgba(17,37,54,1) 0%, rgba(3,13,18,1) 52%, rgba(16,14,3,1) 89%, rgba(5,47,69,1) 100%)`,
//         }}
//       >
//         <div className="flex p-3 gap-2 flex-wrap justify-center w-full items-center">
//           <div className="w-[70%]">
//             <div className=" border-[1px] rounded-3xl p-4">
//               <div className="p-3 justify-center flex pt-12">
//                 <h2 className="lg:text-3xl md:text-5xl font-medium text-white">
//                   MMMUT Gallery Glimpses
//                 </h2>
//               </div>
//               <div className="flex justify-center pt-6">
//                 <Carousel
//                   plugins={[plugin.current]}
//                   // className="bg-[#092734]"
//                   className=""
//                   onMouseEnter={plugin.current.stop}
//                   onMouseLeave={plugin.current.reset}
//                 >
//                   <CarouselContent className="">
//                     {images.map((image, index) => (
//                       <CarouselItem key={index}>
//                         <div className="p-1">
//                           <Card className="bg-transparent text-white">
//                             <CardContent className="flex aspect-square items-center  p-3 flex-col gap-2">
//                               {/* <div className="w-full p-3 border-[1px] border-violet-150 rounded-xl ">
//                           <div className="flex items-center justify-start gap-2">
//                             <div className="rounded-full h-12 w-12 border-[1px] border-violet-150"></div>

//                           </div>
//                         </div> */}
//                               <img
//                                 src={image}
//                                 alt={`Image ${index + 1}`}
//                                 className="absolute top-[10%] w-[90%] h-[85%] object-cover rounded-xl border-[1px] border-violet-150 shadow-sm"
//                               />
//                               <div className="flex justify-center w-full p-3 border-[1px] border-violet-150 rounded-xl shadow-xl">
//                                 <div className="flex items-center">
//                                   {Array.from({ length: images.length }).map(
//                                     (_, index) => (
//                                       <button
//                                         key={index}
//                                         className={`h-2 w-2 rounded-full mx-1 ${
//                                           index === plugin.current.index
//                                             ? "bg-violet-500"
//                                             : "bg-white"
//                                         }`}
//                                       />
//                                     )
//                                   )}
//                                 </div>
//                               </div>
//                             </CardContent>
//                           </Card>
//                         </div>
//                       </CarouselItem>
//                     ))}
//                   </CarouselContent>
//                   <CarouselPrevious className="text-black" />
//                   <CarouselNext className="text-black" />
//                 </Carousel>
//               </div>
//               <div class="absolute right-0 top-0 h-24 w-24 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60 blur-3xl"></div>
//             </div>
//             <div class="absolute right-0 top-0 h-24 w-24 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60 blur-3xl"></div>
//           </div>
//           {/*  */}
//           {/* <div className="w-auto">
//             <div className="w-auto border-[1px] rounded-3xl p-4">
//               <div className="p-3 justify-center flex pt-12">
//                 <h2 className="lg:text-3xl md:text-5xl font-medium text-white">
//                   MMMUT Gallery Glimpses
//                 </h2>
//               </div>
//               <div className="flex justify-center pt-6">
//                 <Carousel
//                   opts={{
//                     align: "start",
//                   }}
//                   orientation="vertical"
//                   className="w-full max-w-xs"
//                 >
//                   <CarouselContent className="-mt-1 h-[200px]">
//                     {Array.from({ length: 5 }).map((_, index) => (
//                       <CarouselItem key={index} className="pt-1 md:basis-1/2">
//                         <div className="p-1">
//                           <Card>
//                             <CardContent className="flex items-center justify-start p-6">
//                               <span className="text-3xl font-semibold">
//                                 {index + 1}
//                               </span>
//                             </CardContent>
//                           </Card>
//                         </div>
//                       </CarouselItem>
//                     ))}
//                   </CarouselContent>
//                   <CarouselPrevious className="text-black" />
//                   <CarouselNext className="text-black" />
//                 </Carousel>
//               </div>
//             </div>
//           </div> */}
//         </div>
//       </section>
//     </>
//   );
// }
