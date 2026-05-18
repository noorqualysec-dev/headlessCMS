const services = [
  "Web App Penetration Testing",
  "Mobile App Penetration Testing",
  "API Security Testing",
  "Cloud Security Testing",
  "Source Code Review",
  "Network Penetration Testing",
];

export default function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold mb-4">
            Our Security Services
          </h2>

          <p className="text-gray-600">
            Comprehensive cybersecurity solutions tailored for modern businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="border rounded-3xl p-8 hover:shadow-2xl transition duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-pink-500 mb-6"></div>

              <h3 className="text-2xl font-semibold mb-4">
                {service}
              </h3>

              <p className="text-gray-600">
                Identify vulnerabilities and secure your digital infrastructure with advanced penetration testing.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}