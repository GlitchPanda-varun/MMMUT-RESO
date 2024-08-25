
export default function Testimonials() {
  return (
    <div className="w-full text-white bg-gradient-to-r from-[#21153a] via-[#110034] to-[#09001E] scroll-smooth">
      <section
        id="testimonial"
        className="flex flex-col items-center justify-center gap-6 py-12 bg-gradient-to-r from-[#21153a] via-[#110034] to-[#09001E]"
       
      >
        <h1 className="flex flex-col md:flex-row gap-2 mb-6 max-w-2xl text-center text-2xl font-semibold tracking-wider md:text-4xl">
          <span>Why people love</span>
          <span className="flex items-center">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/indi-rp.appspot.com/o/mmmut.xyz%2Fpublic%2Flogo_xyz.png?alt=media&token=17641a32-934a-4048-a7ee-d6639cdd1e52"
              alt="MMMUT XYZ"
              className="h-16 w-16 md:h-20 md:w-20"
            />
          </span>
        </h1>
        <div className="flex flex-wrap justify-center gap-6">
          {[1, 2, 3, 4].map((_, index) => (
            <div
              key={index}
              className="card-shadow border-neutral-90 relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg flex flex-col items-start justify-between overflow-hidden rounded-2xl border p-5 shadow-sm transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-md border-neutral-800 hover:shadow-white/10"
            >
              <div className="absolute right-0 top-0 h-16 w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 rounded-2xl bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--primary))] opacity-60 blur-3xl"></div>
              <div className="mb-4 flex flex-col items-start">
                <p className="text-base font-medium text-gray-100">Student Name</p>
                <p className="text-sm text-gray-400">Branch &amp; Session</p>
              </div>
              <p className="text-left text-sm font-light md:text-base text-gray-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla eget justo
                pellentesque, dapibus tortor id, pretium est. Cras nec lacinia urna.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
