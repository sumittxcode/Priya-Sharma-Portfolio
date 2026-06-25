import { Linkedin, Mail, Phone, FileText } from 'lucide-react';
import resumePdf from '../assets/resume.pdf';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF9F6] border-t border-brand-border/60 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
        {/* Brand name */}
        <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-dark mb-4">
          Priya Sharma
        </h2>
        
        <p className="text-xs tracking-[0.2em] font-semibold text-brand-gold uppercase mb-8">
          NEWS ANCHOR • JOURNALIST • VOICE ARTIST
        </p>

        {/* Quick Links Menu */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-10 text-xs uppercase tracking-wider font-semibold text-brand-muted">
          <a href="#about" className="hover:text-brand-dark transition-colors">About</a>
          <a href="#experience" className="hover:text-brand-dark transition-colors">Experience</a>
          <a href="#skills" className="hover:text-brand-dark transition-colors">Skills</a>
          <a href="#showreel" className="hover:text-brand-dark transition-colors">Showreel</a>
          <a href="#contact" className="hover:text-brand-dark transition-colors">Contact</a>
        </div>

        {/* Icon contact elements */}
        <div className="flex gap-6 mb-12">
          {/* Email */}
          <a
            href="mailto:contact@priyasharma.media"
            className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-muted hover:text-brand-dark hover:border-brand-dark transition-all duration-300 shadow-sm"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          {/* Phone */}
          <a
            href="tel:+918381862219"
            className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-muted hover:text-brand-dark hover:border-brand-dark transition-all duration-300 shadow-sm"
            aria-label="Phone"
          >
            <Phone className="w-4 h-4" />
          </a>

          {/* LinkedIn */}

                    <a
            href="https://www.linkedin.com/in/priya-sharma-539478261/"
            target="_blank"
            rel="noopener noreferrer"
           className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center hover:bg-brand-dark hover:text-white transition-all duration-300"
           aria-label="LinkedIn"
           title="LinkedIn Profile"
>
  <Linkedin className="w-4 h-4" />
</a>
          

          {/* Resume PDF */}
          <a
            href={resumePdf}
            download="Priya_Sharma_Resume.pdf"
            className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-muted hover:text-brand-dark hover:border-brand-dark transition-all duration-300 shadow-sm"
            title="Download CV"
            aria-label="Download CV"
          >
            <FileText className="w-4 h-4" />
          </a>
        </div>

        {/* Divider */}
        <div className="w-full max-w-lg h-[1px] bg-brand-border/60 mb-8" />

        {/* Copyright */}
        <div className="text-center space-y-2">
          <p className="text-xs text-brand-muted font-light">
            © {currentYear} Priya Sharma. All Rights Reserved.
          </p>
          <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">
            Broadcast Journalism & Media Personal Brand Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
}
