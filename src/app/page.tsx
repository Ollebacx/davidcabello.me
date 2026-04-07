import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Hero />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
