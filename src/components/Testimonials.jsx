import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Priya brings an exceptional level of composure and authority to the desk. During breaking news cycles, her ability to digest complex wire feeds and deliver them seamlessly is a rare asset.",
      name: "Rajesh Kumar",
      designation: "Executive Producer",
      organization: "Royal Bulletin"
    },
    {
      quote: "Her vocal modulation and narration skills elevated our digital audio bulletins. Priya has a voice that naturally commands attention while maintaining editorial warmth.",
      name: "Sneha Sharma",
      designation: "Head of Content Curation",
      organization: "ShareChat News"
    },
    {
      quote: "A dedicated journalist and a remarkable anchor. Priya's preparation before going on air is meticulous, ensuring that every interview she conducts is sharp, balanced, and insightful.",
      name: "Vikram Malhotra",
      designation: "Editor-in-Chief",
      organization: "Uttar Pradesh Times"
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#FCFCFC] border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase block mb-3">
            06 / PROFESSIONAL FEEDBACK
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-4">
            Testimonials
          </h2>
          <p className="text-brand-muted font-light text-sm md:text-base leading-relaxed">
            Placeholder endorsements from senior editors, producers, and directors in the broadcasting industry.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-brand-border p-8 md:p-10 flex flex-col justify-between shadow-sm relative"
            >
              {/* Quote Icon */}
              <span className="font-serif text-6xl text-brand-gold/30 absolute top-4 left-6 pointer-events-none select-none">
                “
              </span>
              
              <div className="relative z-10 pt-4">
                <p className="font-serif italic text-brand-dark/90 text-base md:text-lg leading-relaxed mb-8">
                  {test.quote}
                </p>
              </div>

              <div className="border-t border-brand-border/60 pt-6">
                <h4 className="font-serif text-base font-bold text-brand-dark">
                  {test.name}
                </h4>
                <p className="text-xs text-brand-muted font-light mt-0.5">
                  {test.designation} — <span className="font-semibold text-brand-gold">{test.organization}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
