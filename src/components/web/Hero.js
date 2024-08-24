import React from "react";

const Hero = () => {
  return (
    <section
      className="hero w-full  flex flex-col justify-center items-center text-white scroll-smooth"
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
              <div className="flex justify-center items-center gap-2 w-36 md:w-40 h-12 md:h-14 bg-[#ECECEC] text-center rounded-3xl font-arial cursor-pointer transition duration-200 hover:scale-105 group">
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
              <div className="relative group w-36 md:w-40 h-12 md:h-14 bg-[#ECECEC] text-center rounded-3xl font-arial transition-transform hover:scale-105 duration-300 cursor-pointer overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center   font-semibold font-sans text-lg text-[#2a2a2b] transition-transform duration-500 group-hover:translate-y-[-100%]">
                    <div className="flex items-center gap-2">
                      <span className="text-white">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 333333 333333"
                          className="w-10 h-10"
                          shapeRendering="geometricPrecision"
                          textRendering="geometricPrecision"
                          imageRendering="optimizeQuality"
                          fillRule="evenodd"
                          clipRule="evenodd"
                        >
                          <defs>
                            <linearGradient
                              id="c"
                              gradientUnits="userSpaceOnUse"
                              x1="161777"
                              y1="83494.9"
                              x2="161777"
                              y2="160738"
                            >
                              <stop offset="0" stopColor="#0ad778" />
                              <stop offset="1" stopColor="#01ef75" />
                            </linearGradient>
                            <linearGradient
                              id="a"
                              gradientUnits="userSpaceOnUse"
                              x1="157831"
                              y1="171301"
                              x2="157831"
                              y2="240739"
                            >
                              <stop offset="0" stopColor="#fe3e4a" />
                              <stop offset="1" stopColor="#e31f50" />
                            </linearGradient>
                            <linearGradient
                              id="b"
                              gradientUnits="userSpaceOnUse"
                              x1="193991"
                              y1="166714"
                              x2="243116"
                              y2="166714"
                            >
                              <stop offset="0" stopColor="#febe00" />
                              <stop offset="1" stopColor="#ffd900" />
                            </linearGradient>
                            <linearGradient
                              id="d"
                              gradientUnits="userSpaceOnUse"
                              x1="142634"
                              y1="119650"
                              x2="142634"
                              y2="208786"
                            >
                              <stop offset="0" stopColor="#02c4ff" />
                              <stop offset="1" stopColor="#01e2ff" />
                            </linearGradient>
                          </defs>
                          <path d="M166667 0c92048 0 166667 74619 166667 166667s-74619 166667-166667 166667S0 258715 0 166667 74619 0 166667 0z" />
                          <path
                            d="M211872 195848l-89298 51780c-2947 1709-4379 2427-7917 2821-735 82-10186-3669-10865-3676l81571-85265 26510 34339z"
                            fill="url(#a)"
                          />
                          <path
                            d="M211886 137567l26045 15039c3594 2076 6709 3598 9413 6917 4403 5405 3829 11600-2515 16817-2804 2306-6589 4219-9754 6055l-23275 13468-26439-34354 26526-23941z"
                            fill="url(#b)"
                          />
                          <path
                            d="M111641 82912c150-9 303-16 455-20 6531-185 9943 2745 15295 5899l84522 48794-26567 23941-73705-78615z"
                            fill="url(#c)"
                          />
                          <path
                            d="M112329 83143l73033 78365-81550 85243c-523-619-981-1305-1376-2047-2530-4763-1820-12094-1820-17469V105279c0-3599-268-7931 325-11684 832-5267 8384-11910 11388-10452z"
                            fill="url(#d)"
                          />
                        </svg>
                      </span>
                      <span className="text-xl">Samagra</span>
                    </div>
                  </div>
                  <span className="absolute inset-0 hidden  group-hover:flex hover:justify-center group-hover:visible items-center justify-center text-black top-full transition-all duration-500  group-hover:top-1/2">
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
                <div className="absolute bottom-[-3rem] left-1/2 transform group-hover:transform-translate-x-1/2 bg-white text-black text-sm rounded-md px-2 py-1  opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:visible">
                  Size: 17Mb
                  <div className="absolute left-1/2 bottom-full transform -translate-x-1/2 border-[10px] hidden border-transparent border-t-white"></div>
                </div>
              </div>
            </div>
          </div>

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
