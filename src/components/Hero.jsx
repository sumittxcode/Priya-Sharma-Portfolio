import { Play, Download, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import priyaImg from '../assets/priya.jpg';
import resumePdf from '../assets/resume.pdf';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center bg-white overflow-hidden">
      {/* Editorial subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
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
    </section>
  );
}
