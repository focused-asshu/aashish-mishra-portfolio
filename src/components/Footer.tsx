import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-12 px-6 md:px-12 max-w-7xl mx-auto border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-neutral-600 font-mono">
      <div>
        © 2026 Aashish Mishra. Built with curiosity.
      </div>
      <div className="flex gap-6 text-neutral-500">
        <a href="#top" className="hover:text-[#111111] transition-colors">Back to Top ↑</a>
      </div>
    </footer>
  );
};
