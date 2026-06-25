import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#FCFCFC] border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-10 md:mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase block mb-3">
            01 / BRAND NARRATIVE
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark tracking-tight">
            About Me
          </h2>
        </div>

        {/* Two Column Elegant Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Brief and core expertise */}
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl md:text-3xl text-brand-dark leading-snug mb-6">
              Priya Sharma is a news anchor, journalist, and voice artist.
            </h3>
            <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed mb-8">
              With a background in Mass Communication, she focuses on delivering clear, balanced, and research-driven broadcast presentation.
            </p>
            
            {/* Soft decorative divider */}
            <div className="w-16 h-[1px] bg-brand-gold mb-8" />
            
            {/* Quick bullets */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-sm font-medium text-brand-dark">Objective news delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-sm font-medium text-brand-dark">Clear vocal articulation</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-sm font-medium text-brand-dark">Focused media research</span>
              </div>
            </div>
          </div>

          {/* Right Column: In-depth narrative biography */}
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-brand-muted font-light leading-relaxed">
            <p>
              Her professional approach is built on thorough scripting, preparation, and screen presence.
            </p>
            <p>
              She aims to connect with audiences through structured reporting, maintaining high standards in editorial and vocal execution.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
