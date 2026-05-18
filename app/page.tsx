import Header from "./components/header";
import Hero from "./components/hero";
import Services from "./components/services";
import Blog from "./components/blog";
import Contact from "./components/contact";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
}