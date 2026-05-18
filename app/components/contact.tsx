"use client";

export default function Contact() {

  async function handleSubmit(e: any) {

    e.preventDefault();

    alert("Form Submitted Successfully!");

  }

  return (
    <section className="relative py-28 overflow-hidden bg-[#0B1023]">

      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/30 rounded-full blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/20 rounded-full blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <span className="bg-gradient-to-r from-blue-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-medium">
            CONTACT US
          </span>

          <h2 className="text-5xl md:text-6xl font-bold text-white mt-6 leading-tight">
            Secure Your Business
            <br />
            With Cybersecurity Experts
          </h2>

          <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
            Protect your applications, APIs, cloud systems,
            and digital infrastructure with advanced security testing.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT SIDE */}

          <div className="space-y-8">

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">

              <h3 className="text-2xl font-semibold text-white mb-3">
                🛡️ Web Application Security
              </h3>

              <p className="text-gray-400">
                Advanced penetration testing for modern web applications.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">

              <h3 className="text-2xl font-semibold text-white mb-3">
                ⚡ API & Cloud Security
              </h3>

              <p className="text-gray-400">
                Secure REST APIs, cloud infrastructure,
                and enterprise systems.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">

              <h3 className="text-2xl font-semibold text-white mb-3">
                🔐 Compliance & VAPT
              </h3>

              <p className="text-gray-400">
                ISO 27001, SOC2, HIPAA and PCI-DSS focused testing.
              </p>

            </div>

          </div>

          {/* RIGHT FORM */}

          <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10 shadow-2xl">

            <h3 className="text-3xl font-bold text-white mb-3">
              Talk To Our Security Team
            </h3>

            <p className="text-gray-400 mb-8">
              Submit your requirements and our experts
              will contact you shortly.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <input
                type="text"
                placeholder="Company Name"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <textarea
                rows={5}
                placeholder="Tell us about your security requirements"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white outline-none"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-pink-500 text-white py-4 rounded-2xl font-semibold text-lg hover:opacity-90 transition"
              >
                Submit Request
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}