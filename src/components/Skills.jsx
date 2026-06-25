import { motion } from 'framer-motion';
import { Tv, PenTool, Mic } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'On-Camera & Broadcast',
      icon: <Tv className="w-5 h-5 text-brand-gold" />,
      description: 'Experience presenting live news bulletins, conducting interviews, and hosting events with a clear on-camera delivery.',
      skills: ['News Anchoring', 'Public Speaking', 'Presentation Skills', 'Event Hosting']
    },
    {
      title: 'Journalism & Writing',
      icon: <PenTool className="w-5 h-5 text-brand-gold" />,
      description: 'Solid grounding in script writing, research, fact-verification, and drafting editorial content for digital and print formats.',
      skills: ['Journalism', 'Script Writing', 'Content Writing', 'Research']
    },
    {
      title: 'Voice & Performance',
      icon: <Mic className="w-5 h-5 text-brand-gold" />,
      description: 'Experienced in vocal pacing and modulation for daily audio bulletins, news reporting, voice-overs, and narration.',
      skills: ['Voice Over', 'Storytelling', 'Media Communication', 'Interviewing']
    }
  ];

  return (
    <section id="skills" className="py-24 md:py-32 bg-[#FCFCFC] border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase block mb-3">
            03 / PROFESSIONAL CAPABILITIES
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark tracking-tight">
            Core Expertise
          </h2>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-brand-border p-8 md:p-10 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative group"
            >
              {/* Gold Top Indicator */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent group-hover:bg-brand-gold transition-colors duration-300" />
              
              <div>
                {/* Header Icon & Title */}
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="p-2.5 bg-brand-light-gray rounded-sm">
                    {category.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-dark">
                    {category.title}
                  </h3>
                </div>

                <p className="text-brand-muted font-light text-sm md:text-base leading-relaxed mb-8">
                  {category.description}
                </p>
              </div>

              {/* Skills Tags List */}
              <div className="border-t border-brand-border/60 pt-6">
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 bg-brand-light-gray text-brand-dark text-xs font-medium tracking-wide uppercase"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
