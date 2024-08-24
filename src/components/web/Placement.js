/* eslint-disable @next/next/no-img-element */
//  npm run dev
import React from "react";

const About = () => {
  return (
    <div className="w-full text-white scroll-smooth">
      <section
        id="about"
        className="flex flex-col items-center justify-center gap-6 py-12 bg-black"
        style={{
          background: `rgb(7,18,18)`,
          background: `linear-gradient(9deg, rgba(7,18,18,1) 0%, rgba(17,37,54,1) 0%, rgba(3,13,18,1) 52%, rgba(16,14,3,1) 89%, rgba(5,47,69,1) 100%)`,
        }}
      >
        <div className="flex flex-col justify-between font-poppins md:flex-row bg-aboutus items-stretch gap-4 rounded-md p-4 lg:gap-12 md:gap-4 sm:gap-4 w-full max-w-6xl mx-auto">
          {/* About Us Text Section */}
          <div className="h-[44vh] lg:w-[40%] flex flex-col rounded-2xl p-4 flex-1  w-full  transition-transform duration-300 ease-in-out hover:scale-105  border-neutral-800 hover:shadow-white/10 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10 border">
            <div className="max-h-[100%] overflow-hidden">
              <p className="text-center p-4 text-3xl font-semibold text-[#d3dce1]">
                About us
              </p>
              <p className="pt-2  sm:text-sm md:text-[14px] lg:text-base text-white font-thin text-ellipsis">
                At <span className="text-[#efefe5]">MMMUT. XYZ</span>, <br />
                Our vision is establishing an approachable and stimulating
                learning environment that fosters academic excellence and
                ongoing development by providing students with thorough notes,
                previous year questions, and necessary academic resources.
                <br />
                We are a team of students, passionate about technology,
                contributing to the student community through our technical
                skills and knowledge, empowering students' academic journey.
              </p>
            </div>
          </div>

          {/* About Us Image Section */}
          <div className="flex-1 h-[44vh] lg:w-[40%] flex items-center  rounded-2xl  justify-center p-2  transition-transform duration-300 ease-in-out hover:scale-105 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10  border  border-neutral-800 hover:shadow-white/10">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/indi-rp.appspot.com/o/mmmut.xyz%2Fpublic%2Flogo_xyz.png?alt=media&token=17641a32-934a-4048-a7ee-d6639cdd1e52"
              className="lazy max-w-[80%] h-[80%]"
              alt="Responsive Image"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
