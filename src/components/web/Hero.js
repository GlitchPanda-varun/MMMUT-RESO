import React from "react";

const Hero = () => {
  return (
    <section
      className="hero w-full h-screen  flex flex-col justify-center items-center text-white"
      style={{
        background:
          "url('https://firebasestorage.googleapis.com/v0/b/indi-rp.appspot.com/o/mmmut.xyz%2Fpublic%2FBackground.png?alt=media&token=405ad950-7a2b-468c-9d0d-5877a8e5ee93') no-repeat center center/cover",
        backgroundBlendMode: "multiply",
      }}
    >
      <div className="p-5 h-full w-full flex flex-col justify-center items-center">
        <div className="p-2 w-full text-center flex flex-col gap-3">
          <div className="p-5 flex flex-wrap justify-center mb-12">
            <span className="font-semibold p-4 text-lg md:text-xl border border-gray-100 rounded-3xl tracking-widest">
              Our website has welcomed over 7,000 visitors! Thank you for your
              support and engagement
            </span>
          </div>
          <div className="p-5 flex flex-col gap-1">
            <h2 className="text-4xl md:text-7xl font-medium text-white">
              Download the Samagra
            </h2>
            <h2 className="text-4xl md:text-7xl font-medium text-white">
              App Now!
            </h2>
          </div>
          <div className="p-5">
            <div className="flex flex-col md:flex-row justify-center gap-5 items-center">
              {/* Explore Button Start here */}
              <div className="flex justify-center items-center gap-2 w-32 md:w-40 h-12 md:h-14 bg-[#ECECEC] text-center rounded-3xl font-arial cursor-pointer transition duration-200 hover:scale-105 group">
                <span className="text-[#2a2a2b] font-semibold">EXPLORE</span>
                <span className="">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    className="w-5 h-5 transition duration-300 group-hover:animate-spin"
                  >
                    <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm306.7 69.1L162.4 380.6c-19.4 7.5-38.5-11.6-31-31l55.5-144.3c3.3-8.5 9.9-15.1 18.4-18.4l144.3-55.5c19.4-7.5 38.5 11.6 31 31L325.1 306.7c-3.2 8.5-9.9 15.1-18.4 18.4zM288 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z" />
                  </svg>
                </span>
              </div>

              {/* Download Button Start Here */}
              <div className="relative group w-32 md:w-40 h-12 md:h-14 bg-[#ECECEC] text-center rounded-3xl font-arial transition hover:scale-105 duration-300 cursor-pointer">
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 flex items-center font-semibold font-sans text-lg justify-center text-[#2a2a2b] transition-all duration-500 group-hover:-translate-y-full">
                    Download
                  </div>
                  <span className="absolute -inset-5 flex items-center justify-center text-black top-full transition-all duration-500 group-hover:-top-5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      role="img"
                      width="24"
                      height="24"
                      preserveAspectRatio="xMidYMid meet"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17"
                      ></path>
                    </svg>
                  </span>
                </div>
                <div className="absolute bottom-[calc(100%+18px)] left-1/2 transform -translate-x-1/2 bg-white text-black text-sm rounded-md px-2 py-1 opacity-0 invisible transition-all duration-500 group-hover:opacity-100 group-hover:visible">
                  Size: 17Mb
                  <div className="absolute left-1/2 bottom-full transform -translate-x-1/2 border-[10px] border-transparent border-t-white"></div>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="h-screen"></div> */}
          <div className="pb-8">
            <div className="p-5 flex flex-wrap flex-col justify-center gap-1">
              <span className="font-semibold text-lg md:text-xl tracking-wider">
                Get all university-related updates at your fingertips.
              </span>
              <span className="font-semibold text-lg md:text-xl">
                Your ultimate guide to academic success
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
