"use client";

import Navbar from "../src/sections/Navbar";
import Hero from "../src/sections/Hero";
import About from "../src/sections/About";
import Projects from "../src/sections/Projects";
import Experiences from "../src/sections/Experiences";
import Testimonial from "../src/sections/Testimonial";
import Contact from "../src/sections/Contact";
import Footer from "../src/sections/Footer";
import NewsletterPopup from "../src/components/NewsletterPopup";

export default function Home() {
  return (
    <div className="container mx-auto max-w-7xl">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="work">
        <Projects />
        <Experiences />
      </div>
      <Testimonial />
      <div id="contact">
        <Contact />
      </div>
      <Footer />
      <NewsletterPopup />
    </div>
  );
}
