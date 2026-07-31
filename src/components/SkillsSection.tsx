import React from 'react';
import { Terminal, Layout, Brain, Sparkles } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const categories = [
    {
      title: 'Programming & Foundations',
      icon: Terminal,
      skills: ['Python', 'JavaScript', 'TypeScript', 'Algorithms', 'Data Structures'],
    },
    {
      title: 'Web & Product',
      icon: Layout,
      skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'FastAPI', 'REST APIs', 'Supabase'],
    },
    {
      title: 'AI & Scientific Computing',
      icon: Brain,
      skills: ['Machine Learning', 'Natural Language Processing', 'SBERT', 'Scientific Visualization', 'Physics Simulations'],
    },
    {
      title: 'Creative & Systems',
      icon: Sparkles,
      skills: ['Three.js', 'HTML Canvas', 'Electron', 'C++ N-API', 'Blockchain Fundamentals', 'Git and GitHub', 'Open-Source Software', 'Open Science'],
    },
  ];

  return (
    <section id="skills" className="w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-black/10">
      <div className="flex flex-col gap-4 mb-16 md:mb-20">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#75C5DE]"></span>
          <span className="text-sm font-semibold tracking-wider uppercase text-neutral-600">Stack &amp; Tools</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#111111]">
          Tools I Work With
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, idx) => {
          const IconComponent = cat.icon;
          return (
            <div
              key={idx}
              className="bg-[#F4F1E8] rounded-3xl p-8 md:p-10 border border-black/5 hover:border-black/20 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white border border-black/10 flex items-center justify-center text-[#111111] shadow-xs">
                  <IconComponent className="w-6 h-6 text-[#111111]" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-[#111111]">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white text-neutral-800 text-sm font-medium rounded-full border border-black/10 shadow-2xs hover:border-[#75C5DE] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
