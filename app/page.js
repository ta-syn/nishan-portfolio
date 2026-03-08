"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PageLoader from "../components/ui/PageLoader";
import CustomCursor from "../components/ui/CustomCursor";
import ScrollProgress from "../components/ui/ScrollProgress";
import Navbar from "../components/ui/Navbar";
import Footer from "../components/ui/Footer";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import Services from "../components/sections/Services";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";
import AnimatedSection from "../components/ui/AnimatedSection";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <PageLoader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main id="main-content">
            <AnimatedSection id="home">
              <Hero />
            </AnimatedSection>

            <AnimatedSection id="about">
              <About />
            </AnimatedSection>

            <AnimatedSection id="projects">
              <Projects />
            </AnimatedSection>

            <AnimatedSection id="skills">
              <Skills />
            </AnimatedSection>

            <AnimatedSection id="services">
              <Services />
            </AnimatedSection>

            <AnimatedSection id="testimonials">
              <Testimonials />
            </AnimatedSection>

            <AnimatedSection id="contact">
              <Contact />
            </AnimatedSection>
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
