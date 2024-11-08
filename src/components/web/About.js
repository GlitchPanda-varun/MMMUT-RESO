import Lottie from "./clubscomponents/LottiePlayer";

const About = () => {
  return (
    <div className="sm:flex items-center max-w-screen-xl">
      <div className="sm:w-1/2 p-10">
        <div className="relative overflow-hidden text-center w-full h-full">
          {/* <img
            src="https://i.imgur.com/WbQnbas.png"
            alt="About Us"
            className="mx-auto animate-float"
          /> */}
          <Lottie
            link="https://lottie.host/33a686bb-5084-4de9-8374-c6a28d6891e3/esY7My5G0I.json"
            wid=""
            className=""
          />
        </div>
      </div>
      <div className="sm:w-1/2 p-5">
        <div className="text font-sans">
          <span className="text-gray-500 border-b-2 font-extrabold border-indigo-600 uppercase bg-clip-text text-transparent bg-gradient-to-r from-[#60528a] to-[#6b8ac5]">
            About us
          </span>
          <h2 className="my-4 font-bold text-3xl sm:text-4xl">
            About{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3f517a] to-[#6b8ac5]">
              MMMUT RESO
            </span>
          </h2>
          <p className="text-white rounded-sm">
            At{" "}
            <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#3f517a] to-[#6b8ac5]">
              MMMUT. XYZ
            </span>
            , <br />
            Our vision is establishing an approachable and stimulating learning
            environment that fosters academic excellence and ongoing development
            by providing students with thorough notes, previous year questions,
            and necessary academic resources.
            <br />
            We are a team of students, passionate about technology, contributing
            to the student community through our technical skills and knowledge,
            empowering students academic journey.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
