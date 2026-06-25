import { motion } from 'framer-motion';

export default function WhyHireMe() {
  const cards = [
    {
      num: '01',
      title: 'Clear Communication',
      desc: 'Vocal clarity, concise delivery, and structured presentation to communicate stories effectively.'
    },
    {
      num: '02',
      title: 'Professional Presentation',
      desc: 'Disciplined news anchoring, adhering to studio deadlines, and adapting swiftly to broadcast requirements.'
    },
    {
      num: '03',
      title: 'Confidence on Camera',
      desc: 'A calm, engaging presence on screen, maintaining eye contact and clear posture under live broadcast pressure.'
    },
    {
      num: '04',
      title: 'Dedication to Quality Work',
      desc: 'Committed to thorough script preparation, factual accuracy, and high standards in every media project.'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-12 md:mb-14 text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase block mb-3">
            05 / VALUE PROPOSITION
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-4">
            Why Hire Me
          </h2>
          <p className="text-brand-muted font-light text-sm md:text-base leading-relaxed">
            Key professional attributes and priorities I bring to anchoring, scripting, and media production.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="p-6 md:p-8 border border-brand-border hover:border-brand-dark hover:shadow-xl transition-all duration-350 bg-white"
            >
              {/* Luxury Number */}
              <span className="font-serif italic text-3xl text-brand-gold/60 block mb-6">
                {card.num}
              </span>

              {/* Title */}
              <h3 className="font-serif text-xl font-bold text-brand-dark mb-3">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-brand-muted font-light text-sm md:text-base leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
