import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../sections/Hero/Hero';
import About from '../sections/About/About';
import Education from '../sections/Education/Education';
import TechStack from '../sections/TechStack/TechStack';
import Skills from '../sections/Skills/Skills';
import Projects from '../sections/Projects/Projects';
import Certificates from '../sections/Certificates/Certificates';
import Contact from '../sections/Contact/Contact';
import ScrollToTop from '../components/common/ScrollToTop';
import CustomCursor from '../components/common/CustomCursor';
import SEO from '../components/common/SEO';

const Home = () => {
  return (
    <>
      {/* Search Engine Optimization meta tags */}
      <SEO />

      {/* Interactive custom pointer cursor */}
      <CustomCursor />

      {/* Floating Action: Back to Top */}
      <ScrollToTop />

      {/* Header Navigation */}
      <Header />

      {/* Page Content Sections */}
<main className="w-full flex flex-col items-center pt-24">
        <Hero />

        <About />
        <Education />
        <TechStack />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      {/* Footer Branding */}
      <Footer />
    </>
  );
};

export default Home;
