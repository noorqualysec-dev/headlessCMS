export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-3xl font-bold mb-4">
            QUALYSEC
          </h2>

          <p className="text-gray-400">
            Advanced cybersecurity and penetration testing solutions.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Services</h3>

          <ul className="space-y-2 text-gray-400">
            <li>Web App Testing</li>
            <li>API Security</li>
            <li>Cloud Security</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Company</h3>

          <ul className="space-y-2 text-gray-400">
            <li>About Us</li>
            <li>Blogs</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Contact
          </h3>

          <p className="text-gray-400">
            contact@qualysec.com
          </p>
        </div>
      </div>
    </footer>
  );
}