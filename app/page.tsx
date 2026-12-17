import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PortraitTransition } from "@/components/PortraitTransition";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="skip-to-content"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <PortraitTransition />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
