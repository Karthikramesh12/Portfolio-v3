import { useState } from "react";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import BackgroundScene from "./components/BackgroundScene";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useLenis from "./lib/useLenis";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useLenis();

  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      <BackgroundScene />
      <div className="fixed inset-0 z-[1] bg-ink/55 pointer-events-none" />
      <div className="grain" />
      <Cursor />
      <Nav />
      <main className={`relative z-10 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
