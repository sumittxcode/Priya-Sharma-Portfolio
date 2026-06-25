import { Play, Download, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import priyaImg from '../assets/priya.jpg';
import resumePdf from '../assets/resume.pdf';

export default function Hero() {
  return (
    <section className="relative lg:min-h-screen pt-24 lg:pt-28 pb-12 lg:pb-16 flex items-center bg-white overflow-hidden">
      {/* Editorial subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10">
        
        {/* DESKTOP HERO: Visible on lg and above - EXACTLY the same as original */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Content Side */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs md:text-sm font-semibold tracking-[0.25em] text-brand-gold uppercase mb-4 block"
            >
              NEWS ANCHOR • JOURNALIST • VOICE ARTIST
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-6xl md:text-8xl font-bold text-brand-dark tracking-tight leading-[0.95] mb-6"
            >
              Priya Sharma
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-brand-muted font-light leading-relaxed max-w-xl mb-10"
            >
              Mass Communication professional with experience in news anchoring, journalism, voice-over work, and content creation. Focused on clear presentation, accurate reporting, and reliable on-camera presence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#showreel"
                className="flex items-center gap-2 px-8 py-4 bg-brand-dark text-white text-xs uppercase tracking-widest font-semibold border border-brand-dark hover:bg-transparent hover:text-brand-dark transition-all duration-300 shadow-lg shadow-black/5"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Showreel
              </a>

              <a
                href={resumePdf}
                download="Priya_Sharma_Resume.pdf"
                className="flex items-center gap-2 px-8 py-4 bg-white text-brand-dark text-xs uppercase tracking-widest font-semibold border border-brand-border hover:border-brand-dark transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="flex items-center gap-2 px-8 py-4 bg-transparent text-brand-dark text-xs uppercase tracking-widest font-semibold border border-transparent hover:border-brand-border transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Right Portrait Side */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-[3/4] bg-brand-light-gray border border-brand-border shadow-2xl overflow-hidden group"
            >
              {/* Real portrait image */}
              <img 
                src={priyaImg} 
                alt="Priya Sharma" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Elegant corner framing lines to simulate camera viewfinder/photography studio */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-brand-gold/40 z-10" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-brand-gold/40 z-10" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-brand-gold/40 z-10" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-brand-gold/40 z-10" />

              {/* Premium Floating Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute bottom-10 -left-6 md:-left-12 glass-card py-3.5 px-5 shadow-lg flex items-center gap-3.5"
              >
                {/* Flashing Red Broadcast Dot */}
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-600"></span>
                </span>
                <div>
                  <p className="text-xs font-semibold text-brand-dark uppercase tracking-wider">
                    NEWS ANCHOR & SHOW HOSTING
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* MOBILE HERO: Tailored and redesigned for phones (Visible below lg) */}
        <div className="block lg:hidden w-full flex flex-col justify-center min-h-[82svh]">
          {/* Profile Card Header Row */}
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-[10px] font-bold tracking-[0.18em] text-brand-gold uppercase block mb-1">
                NEWS ANCHOR • JOURNALIST
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight leading-none mb-1">
                Priya Sharma
              </h1>
              <span className="text-xs text-brand-muted font-medium block">
                Voice Artist & Show Host
              </span>
            </div>

            {/* Small Premium Portrait Frame (Above the fold) */}
            <div className="relative w-20 h-24 sm:w-24 sm:h-32 flex-shrink-0 bg-brand-light-gray border border-brand-border shadow-lg overflow-hidden">
              <img 
                src={priyaImg} 
                alt="Priya Sharma" 
                className="w-full h-full object-cover"
              />
              {/* Miniature viewfinder corners */}
              <div className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-brand-gold/40" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-brand-gold/40" />
              <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l border-brand-gold/40" />
              <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-brand-gold/40" />
            </div>
          </div>

          {/* Short Intro Paragraph */}
          <p className="text-sm text-brand-muted font-light leading-relaxed mb-6">
            Mass Communication professional experienced in news anchoring, journalism, and voice-over work. Focused on clear presentation, accurate reporting, and reliable on-camera presence.
          </p>

          {/* Stacked and structured CTA Buttons for Mobile Grid */}
          <div className="flex flex-col gap-3 w-full">
            <a
              href="#showreel"
              className="flex items-center justify-center gap-2 py-3.5 bg-brand-dark text-white text-xs uppercase tracking-widest font-semibold border border-brand-dark hover:bg-transparent hover:text-brand-dark transition-all duration-300 shadow-md"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Watch Showreel
            </a>
            
            <div className="grid grid-cols-2 gap-3 w-full">
              <a
                href={resumePdf}
                download="Priya_Sharma_Resume.pdf"
                className="flex items-center justify-center gap-2 py-3.5 bg-white text-brand-dark text-xs uppercase tracking-widest font-semibold border border-brand-border hover:border-brand-dark transition-all duration-300"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </a>
              
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 py-3.5 bg-white text-brand-dark text-xs uppercase tracking-widest font-semibold border border-brand-border hover:border-brand-dark transition-all duration-300"
              >
                <Mail className="w-3.5 h-3.5" />
                Contact
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
