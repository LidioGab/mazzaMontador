import React from 'react';

export default function Footer() {
  return (
    <footer className="text-center py-12 border-t border-white/5 text-brand-gray-400 text-xs md:text-sm font-light tracking-wide px-6 bg-brand-black">
      © {new Date().getFullYear()} <span className="text-brand-accent">Rafael Mazza</span> · Montador Profissional · São Paulo, SP
    </footer>
  );
}
