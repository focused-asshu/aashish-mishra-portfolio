import React, { useState } from 'react';
import { ExternalLink, Github, FileText, Activity, ShieldCheck, Cpu, Waves } from 'lucide-react';

export const WorkSection: React.FC = () => {
  const [activeWaveFreq, setActiveWaveFreq] = useState(2);

  return (
    <section id="work" className="w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-black/10">
      <div className="flex flex-col gap-4 mb-16 md:mb-20">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#75C5DE]"></span>
          <span className="text-sm font-semibold tracking-wider uppercase text-neutral-600">Portfolio</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#111111]">
          Selected Work
        </h2>
        <p className="text-lg md:text-xl text-neutral-600 max-w-2xl font-normal leading-relaxed">
          A collection of AI systems, scientific tools and experimental builds created from curiosity.
        </p>
      </div>

      {/* Grid of 4 Core Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 mb-16">
        
        {/* PROJECT 01: PRISM */}
        <div className="group bg-[#F4F1E8] rounded-3xl p-8 md:p-10 flex flex-col justify-between border border-black/5 hover:border-black/20 transition-all duration-300 shadow-sm hover:shadow-md">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#75C5DE]/20 flex items-center justify-center text-[#111111]">
                  <Cpu className="w-5 h-5 text-[#111111]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">Project 01</span>
                  <h3 className="text-2xl font-semibold text-[#111111]">PRISM</h3>
                </div>
              </div>
              <a
                href="https://github.com/focused-asshu/PRISM"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-black/10 group-hover:scale-105 transition-transform"
                aria-label="View PRISM on GitHub"
              >
                <Github className="w-5 h-5 text-[#111111]" />
              </a>
            </div>

            <p className="text-xs font-mono text-[#75C5DE] bg-black/5 inline-block px-3 py-1 rounded-full mb-3">
              Potential Ranking with Intelligent Signal Modeling
            </p>

            <p className="text-neutral-700 leading-relaxed text-sm md:text-base mb-6">
              A local-first candidate-potential ranking system that uses five asynchronous agents to evaluate semantic skill evidence, learning velocity, problem-solving complexity, communication and predicted potential instead of pedigree alone.
            </p>

            {/* Interactive Graphic Representation for PRISM */}
            <div className="bg-white/80 rounded-2xl p-5 mb-6 border border-black/5 font-mono text-xs text-neutral-800 space-y-3">
              <div className="flex justify-between items-center text-neutral-500 text-[11px] pb-2 border-b border-black/5">
                <span>ASYNC AGENT PIPELINE</span>
                <span className="text-[#75C5DE] font-semibold">5 AGENTS ACTIVE</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded bg-[#E4E4E4]/60 border border-black/5 flex items-center justify-between">
                  <span>Semantic Skill</span>
                  <span className="font-bold text-emerald-600">94%</span>
                </div>
                <div className="p-2 rounded bg-[#E4E4E4]/60 border border-black/5 flex items-center justify-between">
                  <span>Learning Velocity</span>
                  <span className="font-bold text-emerald-600">88%</span>
                </div>
                <div className="p-2 rounded bg-[#E4E4E4]/60 border border-black/5 flex items-center justify-between">
                  <span>Complexity Eval</span>
                  <span className="font-bold text-[#75C5DE]">91%</span>
                </div>
                <div className="p-2 rounded bg-[#E4E4E4]/60 border border-black/5 flex items-center justify-between">
                  <span>Predicted Potential</span>
                  <span className="font-bold text-emerald-600">96%</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Python', 'FastAPI', 'SBERT', 'NLP', 'AsyncIO'].map((tag) => (
                <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white border border-black/10 text-neutral-700">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/focused-asshu/PRISM"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#75C5DE] transition-colors"
            >
              <span>View Repository on GitHub</span>
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* PROJECT 02: ClearLedger AI */}
        <div className="group bg-[#F4F1E8] rounded-3xl p-8 md:p-10 flex flex-col justify-between border border-black/5 hover:border-black/20 transition-all duration-300 shadow-sm hover:shadow-md">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#75C5DE]/20 flex items-center justify-center text-[#111111]">
                  <ShieldCheck className="w-5 h-5 text-[#111111]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">Project 02</span>
                  <h3 className="text-2xl font-semibold text-[#111111]">ClearLedger AI</h3>
                </div>
              </div>
              <a
                href="https://github.com/focused-asshu/ClearLedger-AI"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-black/10 group-hover:scale-105 transition-transform"
                aria-label="View ClearLedger AI on GitHub"
              >
                <Github className="w-5 h-5 text-[#111111]" />
              </a>
            </div>

            <p className="text-neutral-700 leading-relaxed text-sm md:text-base mb-4">
              A B2B compliance-assistance MVP for fintech and crypto teams, featuring CSV transaction analysis, transparent AML-style risk scoring, organization-scoped workflows and downloadable review reports.
            </p>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl mb-6">
              <p className="text-xs text-amber-900 font-medium">
                <strong>Notice:</strong> Presented as a compliance-assistance demo MVP for financial transaction auditing; not legal advice and not a live sanctions-screening product.
              </p>
            </div>

            {/* Simulated CSV Risk Matrix graphic */}
            <div className="bg-white/80 rounded-2xl p-4 mb-6 border border-black/5 font-mono text-xs">
              <div className="flex justify-between items-center text-[11px] text-neutral-500 pb-2 border-b border-black/5 mb-2">
                <span>TXID HASH</span>
                <span>AMOUNT</span>
                <span>RISK SCORE</span>
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between items-center text-neutral-800">
                  <span className="text-neutral-500">0x8f...4a1</span>
                  <span>$12,450.00</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">LOW (12)</span>
                </div>
                <div className="flex justify-between items-center text-neutral-800">
                  <span className="text-neutral-500">0x3c...9b2</span>
                  <span>$45,000.00</span>
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">MED (48)</span>
                </div>
                <div className="flex justify-between items-center text-neutral-800">
                  <span className="text-neutral-500">0x7e...1f8</span>
                  <span>$180,000.00</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">LOW (05)</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Risk Scoring'].map((tag) => (
                <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white border border-black/10 text-neutral-700">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/focused-asshu/ClearLedger-AI"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#75C5DE] transition-colors"
            >
              <span>View Repository on GitHub</span>
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* PROJECT 03: Custom Blockchain */}
        <div className="group bg-[#F4F1E8] rounded-3xl p-8 md:p-10 flex flex-col justify-between border border-black/5 hover:border-black/20 transition-all duration-300 shadow-sm hover:shadow-md">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#75C5DE]/20 flex items-center justify-center text-[#111111]">
                  <Activity className="w-5 h-5 text-[#111111]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">Project 03</span>
                  <h3 className="text-2xl font-semibold text-[#111111]">Custom Blockchain</h3>
                </div>
              </div>
              <a
                href="https://github.com/focused-asshu/custom-sample-blockchain"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-black/10 group-hover:scale-105 transition-transform"
                aria-label="View Custom Blockchain on GitHub"
              >
                <Github className="w-5 h-5 text-[#111111]" />
              </a>
            </div>

            <p className="text-neutral-700 leading-relaxed text-sm md:text-base mb-6">
              A blockchain implementation created from scratch to explore cryptographic hashing, proof-of-work, transaction validation and distributed-ledger fundamentals.
            </p>

            {/* Block hash visualization graphic */}
            <div className="bg-white/80 rounded-2xl p-4 mb-6 border border-black/5 font-mono text-xs">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex-1 p-2 rounded bg-[#111111] text-white text-[11px]">
                  <div className="text-[#75C5DE]">BLOCK #04 [NONCE: 4892]</div>
                  <div className="text-neutral-400 truncate">PREV: 0000a3f91...</div>
                  <div className="text-emerald-400 font-bold truncate">HASH: 0000d81e0...</div>
                </div>
                <span className="text-neutral-400 font-bold">➔</span>
                <div className="flex-1 p-2 rounded bg-white border border-black/10 text-[11px]">
                  <div className="text-neutral-800">BLOCK #05 [MINING]</div>
                  <div className="text-neutral-400 truncate">PREV: 0000d81e0...</div>
                  <div className="text-neutral-400 italic">Target: 0000...</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Blockchain', 'Cryptography', 'Proof of Work', 'Transaction Validation'].map((tag) => (
                <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white border border-black/10 text-neutral-700">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/focused-asshu/custom-sample-blockchain"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#75C5DE] transition-colors"
            >
              <span>View Repository on GitHub</span>
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* PROJECT 04: Theory Machine */}
        <div className="group bg-[#F4F1E8] rounded-3xl p-8 md:p-10 flex flex-col justify-between border border-black/5 hover:border-black/20 transition-all duration-300 shadow-sm hover:shadow-md">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#75C5DE]/20 flex items-center justify-center text-[#111111]">
                  <Waves className="w-5 h-5 text-[#111111]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">Project 04</span>
                  <h3 className="text-2xl font-semibold text-[#111111]">Theory Machine</h3>
                </div>
              </div>
              <a
                href="https://github.com/focused-asshu/Theory-Machine"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-black/10 group-hover:scale-105 transition-transform"
                aria-label="View Theory Machine on GitHub"
              >
                <Github className="w-5 h-5 text-[#111111]" />
              </a>
            </div>

            <p className="text-neutral-700 leading-relaxed text-sm md:text-base mb-6">
              An interactive educational platform built around scientific simulations and visualizations that make STEM concepts easier to explore and understand.
            </p>

            {/* Interactive Sine Wave visualizer preview */}
            <div className="bg-white/80 rounded-2xl p-4 mb-6 border border-black/5">
              <div className="flex justify-between items-center text-xs font-mono text-neutral-500 mb-2">
                <span>SIMULATOR: OSCILLATOR WAVEFORM</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveWaveFreq(1)}
                    className={`px-2 py-0.5 rounded ${activeWaveFreq === 1 ? 'bg-[#75C5DE] text-white' : 'bg-black/5'}`}
                  >
                    1x
                  </button>
                  <button
                    onClick={() => setActiveWaveFreq(2)}
                    className={`px-2 py-0.5 rounded ${activeWaveFreq === 2 ? 'bg-[#75C5DE] text-white' : 'bg-black/5'}`}
                  >
                    2x
                  </button>
                  <button
                    onClick={() => setActiveWaveFreq(3)}
                    className={`px-2 py-0.5 rounded ${activeWaveFreq === 3 ? 'bg-[#75C5DE] text-white' : 'bg-black/5'}`}
                  >
                    3x
                  </button>
                </div>
              </div>
              <svg viewBox="0 0 300 50" className="w-full h-12 stroke-[#111111] fill-none stroke-2">
                <path
                  d={`M 0 25 Q ${37.5 / activeWaveFreq} ${5}, ${75 / activeWaveFreq} 25 T ${150 / activeWaveFreq} 25 T ${225 / activeWaveFreq} 25 T ${300 / activeWaveFreq} 25`}
                />
              </svg>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Scientific Visualization', 'STEM Education', 'Interactive Learning', 'Web Development'].map((tag) => (
                <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white border border-black/10 text-neutral-700">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/focused-asshu/Theory-Machine"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#75C5DE] transition-colors"
            >
              <span>View Repository on GitHub</span>
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* PUBLICATION SHOWCASE CARD */}
      <div className="w-full bg-[#111111] text-[#F4F1E8] rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-white/10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#75C5DE]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-[#75C5DE] text-[#111111] font-bold text-xs uppercase rounded-full tracking-wider">
                Research &amp; Publication
              </span>
              <span className="text-xs text-neutral-400 font-mono">December 2025</span>
            </div>

            <h3 className="text-2xl md:text-4xl font-semibold mb-4 text-[#F4F1E8] leading-tight">
              A Computational Visualization of Two-Dimensional Wave Interference Using Python
            </h3>

            <p className="text-sm font-medium text-[#75C5DE] mb-4">
              Publisher: Engineering Archive (engrXiv)
            </p>

            <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
              A Python-based computational visualization of two-dimensional wave interference demonstrating wave superposition, interference patterns and numerical simulation techniques for scientific education.
            </p>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3 text-xs font-mono text-neutral-300">
              <FileText className="w-5 h-5 text-[#75C5DE]" />
              <div>
                <div>DOI: engrXiv Research Paper</div>
                <div className="text-neutral-500">Open Science Peer Repository</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
