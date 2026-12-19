import { useState, useEffect } from 'react';
import BackgroundScene from './components/BackgroundScene';
import ProgressBar from './components/ProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WelcomeScreen from './components/WelcomeScreen';
import { useScrollReveal } from './hooks/useScrollReveal';
import './App.css';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  useScrollReveal();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  const handleEnter = () => {
    window.scrollTo(0, 0);
    setHasEntered(true);
  };

  return (
    <>
      <WelcomeScreen onEnter={handleEnter} />
      <BackgroundScene hasEntered={hasEntered} />
      <ProgressBar />
      <div className={`page ${hasEntered ? 'page-entered' : 'page-standby'}`}>
        <Navbar />
        <main id="top">
          <Hero name="Kunal Patidar" />
          <About />
          <Work />
          <Skills />
          <Experience />
          <Contact email="kunalpatidar2144@gmail.com" />
        </main>
        <Footer name="Kunal Patidar" />
      </div>
    </>
  );
}
