import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Showreel from './components/Showreel';
import WhyHireMe from './components/WhyHireMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-brand-dark font-sans antialiased selection:bg-brand-gold/20 selection:text-brand-dark">
      {/* Premium Glassmorphic Top Navigation */}
      <Navbar />

      {/* Main Structural Layout */}
      <main>
        {/* Hero Banner Section */}
        <Hero />

        {/* Section 01: About Biography & Media Stats */}
        <About />

        {/* Section 02: Career Timeline */}
        <Experience />

        {/* Section 03: Categorized Core Expertise */}
        <Skills />

        {/* Section 04: Large Cinematic Showreel Embed Placeholder */}
        <Showreel />

        {/* Section 05: Recruiter Value-Add Proposition Cards */}
        <WhyHireMe />

        {/* Section 07: Connection Forms & Channels */}
        <Contact />
      </main>

      {/* Footer Navigation & Secondary Details */}
      <Footer />
    </div>
  );
}
