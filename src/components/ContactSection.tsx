import React from 'react';
import { Mail, Github, Linkedin, FileDown, MapPin, ArrowUpRight } from 'lucide-react';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="contact" className="w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-black/10">
      <div className="bg-[#111111] text-[#F4F1E8] rounded-3xl p-8 md:p-16 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#75C5DE]/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#75C5DE]"></span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#75C5DE]">Get In Touch</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#F4F1E8] leading-tight">
              Let’s Build Something Interesting
            </h2>

            <p className="text-base md:text-xl text-neutral-300 max-w-2xl leading-relaxed">
              I’m open to internships, collaborations, research-oriented projects and ambitious ideas involving physics, AI, creative coding or useful software.
            </p>

            <div className="flex items-center gap-2 text-sm text-neutral-400 font-mono">
              <MapPin className="w-4 h-4 text-[#75C5DE]" />
              <span>Odisha, India</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Primary Email CTA */}
            <a
              href="mailto:focused.aashish@gmail.com"
              className="w-full py-4 px-6 bg-[#75C5DE] hover:bg-[#64b5cd] text-[#111111] font-semibold text-center rounded-full flex items-center justify-center gap-3 transition-colors shadow-lg group"
            >
              <Mail className="w-5 h-5 text-[#111111]" />
              <span>Email Me</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Secondary Links */}
            <div className="grid grid-cols-1 gap-3 pt-2">
              <a
                href="https://github.com/focused-asshu"
                target="_blank"
                rel="noreferrer noopener"
                className="py-3 px-5 bg-white/10 hover:bg-white/15 text-white rounded-2xl flex items-center justify-between text-sm font-medium border border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[#75C5DE]" />
                  <span>GitHub</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400" />
              </a>

              <a
                href="https://www.linkedin.com/in/aashish-mishra-249820415/"
                target="_blank"
                rel="noreferrer noopener"
                className="py-3 px-5 bg-white/10 hover:bg-white/15 text-white rounded-2xl flex items-center justify-between text-sm font-medium border border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[#75C5DE]" />
                  <span>LinkedIn</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="py-3 px-5 bg-white/10 hover:bg-white/15 text-white rounded-2xl flex items-center justify-between text-sm font-medium border border-white/10 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <FileDown className="w-4 h-4 text-[#75C5DE]" />
                  <span>Download Resume</span>
                </div>
                <span className="text-xs font-mono text-[#75C5DE]">PDF</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
