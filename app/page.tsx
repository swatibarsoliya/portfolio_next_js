"use client";
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
// import ModeToggle from './components/ModeToggle';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-inter">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      {/* <ModeToggle/> */}
    </div>
  );
}

