import React from 'react';
import { MapPin, BookOpen, Atom, Code2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Heading & Location Badge */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#75C5DE]"></span>
            <span className="text-sm font-semibold tracking-wider uppercase text-neutral-600">Background</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#111111]">
            About Me
          </h2>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-black/10 text-neutral-700 text-sm font-medium w-fit">
            <MapPin className="w-4 h-4 text-[#75C5DE]" />
            <span>Odisha, India</span>
          </div>

          <div className="p-6 bg-[#F4F1E8] rounded-2xl border border-black/5 flex flex-col gap-4 mt-2">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-[#75C5DE]" />
              <span className="text-sm font-semibold text-[#111111]">Current Focus</span>
            </div>
            <p className="text-xs md:text-sm text-neutral-600 leading-relaxed">
              Pursuing CS50x: Introduction to Computer Science (HarvardX) while actively researching wave physics, natural language processing, and high-performance algorithms.
            </p>
          </div>
        </div>

        {/* Right Column: Bio Content */}
        <div className="lg:col-span-7 flex flex-col gap-8 text-neutral-800 text-base md:text-lg leading-relaxed font-normal">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-black/10 shadow-sm space-y-6">
            <p>
              I’m Aashish Mishra, an 18-year-old student developer from Odisha, India, obsessed with physics and building things from first principles. I create scientific simulations, AI and NLP tools, desktop experiments and interactive web products. I enjoy turning difficult ideas into systems people can actually see, test and understand.
            </p>
            <p>
              I’m currently pursuing CS50x: Introduction to Computer Science and continuing to learn through open-source projects, research-driven experiments and ambitious personal builds.
            </p>
          </div>

          {/* Three key mindset pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-[#F4F1E8] border border-black/5">
              <Atom className="w-6 h-6 text-[#75C5DE] mb-3" />
              <h4 className="font-semibold text-[#111111] mb-1">First-Principles Thinking</h4>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Deconstructing physics equations and algorithm internals down to raw code rather than relying on high-level abstractions.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F4F1E8] border border-black/5">
              <Code2 className="w-6 h-6 text-[#75C5DE] mb-3" />
              <h4 className="font-semibold text-[#111111] mb-1">Interactive Education</h4>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Transforming abstract formulas into visual, interactive simulations that reveal physical behavior.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
