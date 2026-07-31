import React from 'react';
import { X, Download, Mail, Github, Linkedin, MapPin, Award, GraduationCap, Code2, BookOpen } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadText = () => {
    const textContent = `AASHISH MISHRA — RESUME
Location: Odisha, India
Email: focused.aashish@gmail.com
GitHub: https://github.com/focused-asshu
LinkedIn: https://www.linkedin.com/in/aashish-mishra-249820415/

OBJECTIVE & SUMMARY
Physics, AI & Creative Coding enthusiast and 18-year-old student developer from Odisha, India, obsessed with building scientific simulations, AI/NLP tools, and software from first principles.

CURRENT LEARNING
• CS50x: Introduction to Computer Science — Harvard University / HarvardX (July 2026 — Present)

PUBLICATIONS & RESEARCH
• A Computational Visualization of Two-Dimensional Wave Interference Using Python
  Engineering Archive (engrXiv) — December 2025
  Demonstrating wave superposition, interference patterns, and numerical simulation techniques.

CERTIFICATIONS
• NASA Open Science 101 — NASA Science Mission Directorate
• NASA Open Science Essentials — NASA Transform to Open Science (TOPS)
• LFD102: Beginner's Guide to Open Source Software Development — The Linux Foundation

FEATURED PROJECTS
1. PRISM (Potential Ranking with Intelligent Signal Modeling)
   https://github.com/focused-asshu/PRISM
   Local-first candidate-potential ranking system using five asynchronous agents to evaluate semantic skill evidence, learning velocity, and problem-solving complexity.
   Tech: Python, FastAPI, SBERT, NLP, AsyncIO

2. ClearLedger AI
   https://github.com/focused-asshu/ClearLedger-AI
   B2B compliance-assistance MVP for fintech and crypto teams, featuring CSV transaction analysis and AML-style risk scoring.
   Tech: Next.js, TypeScript, Tailwind CSS, Supabase

3. Custom Blockchain
   https://github.com/focused-asshu/custom-sample-blockchain
   Blockchain implementation from scratch exploring cryptographic hashing, proof-of-work, and transaction validation.
   Tech: Cryptography, Proof of Work, Distributed Ledger

4. Theory Machine
   https://github.com/focused-asshu/Theory-Machine
   Interactive educational platform built around scientific simulations and visualizations for STEM concepts.
   Tech: Scientific Visualization, STEM Education, Web Development

TECHNICAL SKILLS
• Languages: Python, JavaScript, TypeScript, C, HTML/CSS
• Web & Frameworks: React, Next.js, Vite, Tailwind CSS, FastAPI, REST APIs, Supabase
• AI & Scientific: Machine Learning, NLP, SBERT, Scientific Visualization, Physics Simulations, Three.js, Canvas
• Tools: Git, GitHub, Linux, Electron, Open Science Protocols
`;

    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Aashish_Mishra_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-[10000] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      <div className="bg-[#F4F1E8] text-[#111111] w-full max-w-4xl rounded-3xl shadow-2xl border border-black/10 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header Bar */}
        <div className="p-6 md:p-8 bg-[#111111] text-[#F4F1E8] flex justify-between items-center border-b border-white/10 shrink-0">
          <div>
            <span className="text-xs font-mono text-[#75C5DE] uppercase tracking-wider block">Official Resume</span>
            <h2 className="text-2xl md:text-3xl font-bold">Aashish Mishra</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadText}
              className="px-4 py-2 bg-[#75C5DE] hover:bg-[#64b5cd] text-[#111111] rounded-full text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download TXT</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Content */}
        <div className="p-6 md:p-10 overflow-y-auto space-y-8 text-sm leading-relaxed">
          
          {/* Contact Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-black/5 font-mono text-xs">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#75C5DE]" />
              <span>Odisha, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#75C5DE]" />
              <a href="mailto:focused.aashish@gmail.com" className="hover:underline">focused.aashish@gmail.com</a>
            </div>
            <div className="flex items-center gap-2">
              <Github className="w-4 h-4 text-[#75C5DE]" />
              <a href="https://github.com/focused-asshu" target="_blank" rel="noreferrer" className="hover:underline">github.com/focused-asshu</a>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin className="w-4 h-4 text-[#75C5DE]" />
              <a href="https://www.linkedin.com/in/aashish-mishra-249820415/" target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/aashish-mishra</a>
            </div>
          </div>

          {/* Education & Current Learning */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#111111] flex items-center gap-2 uppercase tracking-wider border-b border-black/10 pb-2">
              <GraduationCap className="w-5 h-5 text-[#75C5DE]" />
              <span>Education &amp; Current Coursework</span>
            </h3>
            <div className="p-4 bg-white rounded-xl border border-black/5">
              <div className="flex justify-between font-semibold">
                <span>CS50x: Introduction to Computer Science</span>
                <span className="text-xs font-mono text-[#75C5DE]">July 2026 — Present</span>
              </div>
              <div className="text-xs text-neutral-600 mb-2">Harvard University / HarvardX (Online Non-Degree Course)</div>
              <p className="text-xs text-neutral-600">
                Foundational computer science curriculum focusing on memory management, algorithm complexity, data structures, web APIs, and C/Python/SQL implementations.
              </p>
            </div>
          </div>

          {/* Publication */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#111111] flex items-center gap-2 uppercase tracking-wider border-b border-black/10 pb-2">
              <BookOpen className="w-5 h-5 text-[#75C5DE]" />
              <span>Research &amp; Publications</span>
            </h3>
            <div className="p-4 bg-white rounded-xl border border-black/5">
              <div className="flex justify-between font-semibold">
                <span>A Computational Visualization of Two-Dimensional Wave Interference Using Python</span>
                <span className="text-xs font-mono text-neutral-500">Dec 2025</span>
              </div>
              <div className="text-xs font-mono text-neutral-500 mb-2">Engineering Archive (engrXiv)</div>
              <p className="text-xs text-neutral-600">
                Demonstrating wave superposition, interference patterns, and numerical simulation techniques for scientific education.
              </p>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#111111] flex items-center gap-2 uppercase tracking-wider border-b border-black/10 pb-2">
              <Code2 className="w-5 h-5 text-[#75C5DE]" />
              <span>Key Software Projects</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 bg-white rounded-xl border border-black/5">
                <div className="font-semibold">PRISM (Agentic NLP Ranking)</div>
                <div className="text-xs text-neutral-600 my-1">Local-first candidate-potential evaluation using 5 async agents.</div>
                <div className="text-[11px] font-mono text-neutral-500">Python • FastAPI • SBERT • NLP</div>
              </div>
              <div className="p-4 bg-white rounded-xl border border-black/5">
                <div className="font-semibold">ClearLedger AI</div>
                <div className="text-xs text-neutral-600 my-1">B2B compliance assistance MVP with transaction risk scoring.</div>
                <div className="text-[11px] font-mono text-neutral-500">Next.js • TypeScript • Supabase</div>
              </div>
              <div className="p-4 bg-white rounded-xl border border-black/5">
                <div className="font-semibold">Custom Blockchain</div>
                <div className="text-xs text-neutral-600 my-1">Cryptographic proof-of-work &amp; transaction hash validator.</div>
                <div className="text-[11px] font-mono text-neutral-500">Blockchain • Cryptography • PoW</div>
              </div>
              <div className="p-4 bg-white rounded-xl border border-black/5">
                <div className="font-semibold">Theory Machine</div>
                <div className="text-xs text-neutral-600 my-1">Interactive STEM simulations and physics visualizations.</div>
                <div className="text-[11px] font-mono text-neutral-500">Physics • Visualizations • Web</div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#111111] flex items-center gap-2 uppercase tracking-wider border-b border-black/10 pb-2">
              <Award className="w-5 h-5 text-[#75C5DE]" />
              <span>Certifications</span>
            </h3>
            <ul className="list-disc list-inside text-xs text-neutral-700 space-y-1 bg-white p-4 rounded-xl border border-black/5">
              <li>NASA Open Science 101 — NASA Science Mission Directorate</li>
              <li>NASA Open Science Essentials — NASA Transform to Open Science (TOPS)</li>
              <li>LFD102: Beginner’s Guide to Open Source Software Development — The Linux Foundation</li>
            </ul>
          </div>

        </div>

        {/* Footer info */}
        <div className="p-4 bg-neutral-200 text-neutral-600 text-xs text-center border-t border-black/5 shrink-0">
          Aashish Mishra Portfolio Resume Document
        </div>
      </div>
    </div>
  );
};
