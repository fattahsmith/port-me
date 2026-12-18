import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { MyJourney } from "@/components/sections/MyJourney";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { GitHubDashboard } from "@/components/sections/GitHubDashboard";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <MyJourney />
        <Skills />
        <Projects />
        <GitHubDashboard />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
