import { useState } from 'react';
import { Play, X, Video } from 'lucide-react';
import { motion } from 'framer-motion';
import showreelVideo from '../assets/showreel.mp4';

export default function Showreel() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="showreel" className="py-16 md:py-24 bg-brand-dark text-white relative overflow-hidden">
      {/* Subtle grid background to overlay dark theme */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="mb-10 md:mb-12 text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase block mb-3">
            04 / MEDIA DEMONSTRATION
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Featured Showreel
          </h2>
          <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed">
            A compilation of news anchoring bulletins and voice artist segments.
          </p>
        </div>

        {/* Video Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto aspect-[16/9] bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden group"
        >
          {isPlaying ? (
            <div className="relative w-full h-full">
              <video
                src={showreelVideo}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPlaying(false);
                }}
                className="absolute top-4 right-4 z-30 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors border border-white/10"
                aria-label="Close video"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div 
              className="w-full h-full flex flex-col justify-between p-8 relative cursor-pointer"
              onClick={() => setIsPlaying(true)}
            >
              {/* Subtle vignette layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 z-10 transition-opacity duration-300 group-hover:opacity-90" />

              {/* Framing Lines */}
              <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-brand-gold/30 z-10" />
              <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-brand-gold/30 z-10" />
              <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-brand-gold/30 z-10" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-brand-gold/30 z-10" />

              {/* Technical Viewfinder Labels */}
              <div className="absolute top-6 left-16 text-[9px] font-mono tracking-widest text-zinc-500 uppercase z-10 hidden sm:block">
                REC • PLAYBACK
              </div>
              <div className="absolute top-6 right-16 text-[9px] font-mono tracking-widest text-zinc-500 uppercase z-10 hidden sm:block">
                1080P 60FPS
              </div>

              {/* Large Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white text-brand-dark flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:bg-brand-gold group-hover:text-white"
                >
                  <Play className="w-8 h-8 md:w-10 md:h-10 translate-x-0.5 fill-current" />
                </motion.div>
              </div>

              {/* Inner Studio Mock Background Artwork */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10 select-none pointer-events-none transition-all duration-500 group-hover:scale-105">
                <Video className="w-48 h-48 text-white" />
              </div>

              {/* Video Metadata / Footer */}
              <div className="absolute bottom-6 left-6 sm:left-12 right-6 sm:right-12 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block mb-1">
                    LATEST COMPILATION
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white tracking-wide">
                    Anchoring & Voice-Over Compilation
                  </h3>
                </div>
                <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                  DURATION: 03:45 MINS
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
