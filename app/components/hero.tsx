export default function Hero() {
  return (
    <section className="bg-[#f7f5ff] py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <p className="text-blue-600 font-medium mb-4">
            Next-Generation Security
          </p>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            Human-Led AI Powered
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-pink-500">
              {" "}Penetration Testing
            </span>
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            Secure your applications, APIs, and cloud infrastructure
            with advanced cybersecurity testing solutions.
          </p>

          <div className="flex gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-pink-500 text-white px-7 py-3 rounded-full">
              Talk To Expert
            </button>

            <button className="border border-blue-600 text-blue-600 px-7 py-3 rounded-full">
              Book Demo
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            alt="Cyber Security"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}