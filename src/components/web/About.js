const About = () => {
  return (
    <div className="sm:flex items-center max-w-screen-xl">
      <div className="sm:w-1/2 p-10">
        <div className="relative overflow-hidden text-center">
          <img
            src="https://i.imgur.com/WbQnbas.png"
            alt="About Us"
            className="mx-auto animation-float"
          />
        </div>
      </div>
      <div className="sm:w-1/2 p-5">
        <div className="text">
          <span className="text-gray-500 border-b-2 font-extrabold border-indigo-600 uppercase">
            About us
          </span>
          <h2 className="my-4 font-bold text-3xl sm:text-4xl">
            About <span className="text-indigo-600">MMMUT RESO</span>
          </h2>
          <p className="text-white rounded-sm">
            At <span className="text-[#efefe5] font-semibold">MMMUT. XYZ</span>,{" "}
            <br />
            Our vision is establishing an approachable and stimulating learning
            environment that fosters academic excellence and ongoing development
            by providing students with thorough notes, previous year questions,
            and necessary academic resources.
            <br />
            We are a team of students, passionate about technology, contributing
            to the student community through our technical skills and knowledge,
            empowering students' academic journey.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
