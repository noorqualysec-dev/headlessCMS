export default function Header() {
  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">
          QUALYSEC
        </h1>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Solutions</a>
          <a href="#">Pricing</a>
          <a href="#">Blogs</a>
          <a href="#">Contact</a>
        </nav>

        <button className="bg-gradient-to-r from-blue-600 to-pink-500 text-white px-5 py-2 rounded-full">
          Contact Us
        </button>
      </div>
    </header>
  );
}