import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#FCFCFC] border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20">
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
              Professional news anchoring, reporting, and vocal performance.
            </h3>
            <p className="text-brand-muted font-light leading-relaxed mb-8">
              Priya Sharma is a media professional specializing in news anchoring, journalism, and voice-over work. With experience across regional broadcast and digital news platforms, she focuses on presenting news clearly and professionally.
            </p>
            
            {/* Soft decorative divider */}
            <div className="w-16 h-[1px] bg-brand-gold mb-8" />
            
            {/* Quick bullets */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-sm font-medium text-brand-dark">Specialist in Prime Time Bulletins</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-sm font-medium text-brand-dark">Professional Voice Artist for Ad Campaigns & Documentaries</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-sm font-medium text-brand-dark">Experienced Script & Editorial Writer</span>
              </div>
            </div>
          </div>

          {/* Right Column: In-depth narrative biography */}
          <div className="lg:col-span-7 space-y-6 text-brand-muted font-light leading-relaxed">
            <p>
              I am a Mass Communication graduate with a focus on broadcast journalism. I believe in delivering news transparently, relying on solid research and preparation before going on air.
            </p>
            <p>
              Having worked as an anchor and editor with platforms like Royal Bulletin, Uttar Pradesh Times, and ShareChat, I have handled live bulletins, regional news scripting, and voice-over coordination.
            </p>
            <p>
              As a voice artist, I have recorded daily audio news segments requiring vocal clarity and pacing. I also assist with scripting and content writing to ensure the editorial standards of the station are met.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
