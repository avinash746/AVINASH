import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Vision from "@/components/Vision";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Training from "@/components/Training";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import GithubActivity from "@/components/GithubActivity";
import ScheduleMeeting from "@/components/ScheduleMeeting";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Vision />
      <Skills />
      <Education />
      <Training />
      <Experience />
      <Projects />
      <Certificates />
      <Achievements />
      <GithubActivity />
      <ScheduleMeeting />
      <Contact />
      <Footer />
    </main>
  );
}
