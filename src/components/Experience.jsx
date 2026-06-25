import { motion } from 'framer-motion';

export default function Experience() {
  const experiences = [
    {
      company: 'Royal Bulletin',
      role: 'News Anchor',
      period: '2025 – 2026',
      details: [
        'Served as the lead news anchor for prime-time evening bulletins, commanding high viewership ratings.',
        'Delivered real-time breaking news updates with composure and accuracy under high-pressure scenarios.'
      ]
    },
    {
      company: 'Uttar Pradesh Times',
      role: 'Sub Editor & News Anchor',
      period: '2024 – 2025',
      details: [
        'Combined editorial judgment and anchoring skills to curate, write, and present daily regional news.',
        'Sub-edited editorial copy, verified facts, and coordinated with ground reporters for live coverage.'
      ]
    },
    {
      company: 'Public Organisation',
      role: 'News Anchor',
      period: '2022 – 2023',
      details: [
        'Anchored public-sector news releases, institutional policy updates, and educational broadcasts.',
        'Drafted engaging show formats and scripts focusing on community development and public services.',
        'Collaborated with production crews to direct visual layouts and teleprompter cues.'
      ]
    },
    {
      company: 'ShareChat',
      role: 'News Voice Artist',
      period: '2021 – 2022',
      details: [
        'Recorded high-quality voice bulletins, podcasts, and audio narratives for millions of daily active users.',
        'Maintained peak voice modulation, correct pronunciation, and tone control across diverse news formats.',
        'Curated audio scripts, ensuring high listener engagement and information retention.'
      ]
    },
    {
      company: 'Dainik Jagran',
      role: 'Editorial Intern',
      period: '2020',
      details: [
        'Assisted senior editors in drafting local news reports, feature articles, and editorial pieces.',
        'Conducted research, verified source credentials, and gathered field quotes for active assignments.',
        'Learned print layout guidelines, headline copywriting, and press release processing.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-20 md:mb-24 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase block mb-3">
              02 / PROFESSIONAL JOURNEY
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark tracking-tight">
              Experience
            </h2>
          </div>
          <p className="text-brand-muted font-light leading-relaxed max-w-sm mt-4 md:mt-0">
            A chronological timeline of anchoring, journalism, and vocal performance roles in leading media houses.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto pl-6 md:pl-12 border-l border-brand-border">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative mb-16 last:mb-0"
            >
              {/* Timeline Bullet */}
              <span className="absolute -left-[31px] md:-left-[55px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-dark bg-white">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              </span>

              {/* Grid content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                {/* Period & Company */}
                <div className="md:col-span-4">
                  <span className="text-xs font-semibold tracking-wider text-brand-gold uppercase font-mono">
                    {exp.period}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-brand-dark mt-1">
                    {exp.company}
                  </h3>
                  <p className="text-xs uppercase tracking-widest font-semibold text-brand-muted mt-0.5">
                    {exp.role}
                  </p>
                </div>

                {/* Details List */}
                <div className="md:col-span-8">
                  <ul className="space-y-3 text-sm md:text-base text-brand-muted font-light leading-relaxed">
                    {exp.details.map((detail, idx) => (
                      <li key={idx} className="relative pl-5">
                        <span className="absolute left-0 top-2.5 w-1.5 h-[1px] bg-brand-gold" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
