import React from 'react';
import { GraduationCap, Award, BookOpenCheck } from 'lucide-react';

export const CredentialsSection: React.FC = () => {
  return (
    <section id="credentials" className="w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-black/10">
      <div className="flex flex-col gap-4 mb-16 md:mb-20">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#75C5DE]"></span>
          <span className="text-sm font-semibold tracking-wider uppercase text-neutral-600">Verification</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#111111]">
          Learning &amp; Credentials
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Education & Current Coursework */}
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-black/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#F4F1E8] flex items-center justify-center text-[#111111] mb-6">
              <GraduationCap className="w-6 h-6 text-[#111111]" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-widest text-[#75C5DE] mb-2 block">
              Current Learning
            </span>

            <h3 className="text-2xl font-semibold text-[#111111] mb-3">
              CS50x: Introduction to Computer Science
            </h3>

            <p className="text-sm font-medium text-neutral-600 mb-4">
              Harvard University / HarvardX (Online Non-Degree Course)
            </p>

            <p className="text-xs text-neutral-500 leading-relaxed mb-6">
              Rigorous foundational computer science course covering abstraction, algorithms, data structures, memory management, resource management, security, software engineering, and web development in C, Python, SQL, and JavaScript.
            </p>
          </div>

          <div className="pt-4 border-t border-black/5 flex justify-between items-center text-xs font-mono text-neutral-500">
            <span>Enrolled: July 2026 — Present</span>
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold">ACTIVE</span>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-black/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#F4F1E8] flex items-center justify-center text-[#111111] mb-6">
              <Award className="w-6 h-6 text-[#111111]" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-widest text-[#75C5DE] mb-2 block">
              Certifications
            </span>

            <h3 className="text-2xl font-semibold text-[#111111] mb-6">
              Open Science &amp; Linux
            </h3>

            <div className="space-y-4 text-sm">
              <div className="p-3 bg-[#F4F1E8] rounded-xl border border-black/5">
                <div className="font-semibold text-[#111111]">NASA Open Science 101</div>
                <div className="text-xs text-neutral-600">NASA Science Mission Directorate</div>
              </div>

              <div className="p-3 bg-[#F4F1E8] rounded-xl border border-black/5">
                <div className="font-semibold text-[#111111]">NASA Open Science Essentials</div>
                <div className="text-xs text-neutral-600">NASA Transform to Open Science (TOPS)</div>
              </div>

              <div className="p-3 bg-[#F4F1E8] rounded-xl border border-black/5">
                <div className="font-semibold text-[#111111]">LFD102: Beginner’s Guide to Open Source</div>
                <div className="text-xs text-neutral-600">The Linux Foundation</div>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-black/5 text-xs font-mono text-neutral-500">
            Certified in Open Data &amp; Open Source Software
          </div>
        </div>

        {/* Publication */}
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-black/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#F4F1E8] flex items-center justify-center text-[#111111] mb-6">
              <BookOpenCheck className="w-6 h-6 text-[#111111]" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-widest text-[#75C5DE] mb-2 block">
              Academic Paper
            </span>

            <h3 className="text-xl font-semibold text-[#111111] mb-2 leading-snug">
              Wave Interference Visualization
            </h3>

            <p className="text-xs font-mono text-neutral-600 mb-4">
              Engineering Archive (engrXiv) — Dec 2025
            </p>

            <p className="text-xs text-neutral-600 leading-relaxed mb-6">
              A Computational Visualization of Two-Dimensional Wave Interference Using Python demonstrating superposition, interference patterns and numerical simulation techniques for scientific education.
            </p>
          </div>

          <div className="pt-4 border-t border-black/5 flex justify-between items-center text-xs font-mono text-neutral-500">
            <span>Preprint Archive</span>
            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-semibold">engrXiv</span>
          </div>
        </div>

      </div>
    </section>
  );
};
