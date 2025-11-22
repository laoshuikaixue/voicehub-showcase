import React from 'react';
import { Github, Heart } from 'lucide-react';

interface FooterProps {
    lang: string;
    content: any;
}

export const Footer: React.FC<FooterProps> = ({ lang, content }) => {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-dark-950 relative overflow-hidden">
        {/* Background flourish */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-brand-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold font-display text-white flex items-center gap-2 justify-center md:justify-start">
            VoiceHub
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-white/60 font-mono uppercase tracking-wider">v1.0</span>
          </h3>
          <p className="text-white/40 text-sm mt-1">{content.tagline}</p>
        </div>

        <div className="flex items-center gap-6">
            <a href="https://github.com/laoshuikaixue/VoiceHub" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group">
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">GitHub</span>
            </a>
        </div>

        <div className="flex items-center gap-2 text-sm text-white/40">
          <span>{content.madeWith}</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
          <span>{content.using}</span>
        </div>
      </div>
    </footer>
  );
};