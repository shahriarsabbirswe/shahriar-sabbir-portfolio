import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutAndEducation from "@/components/AboutAndEducation";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ResearchAndExperience from "@/components/ResearchAndExperience";
import ContactAndFooter from "@/components/ContactAndFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <AboutAndEducation />
        <Skills />
        <Projects />
        <ResearchAndExperience />
        <ContactAndFooter />
      </main>
    </div>
  );
}
