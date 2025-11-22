import React from 'react';
import { motion } from 'framer-motion';

const technologies = [
  "Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", 
  "Nuxt Server API", "Drizzle ORM", "Neon Database", 
  "PostgreSQL", "Redis", "JWT", "Serverless"
];

interface TechStackProps {
    lang: string;
    content: any;
}

export const TechStack: React.FC<TechStackProps> = ({ lang, content }) => {
  return (
    <section className="py-20 border-y border-white/5 bg-black/50 backdrop-blur-sm overflow-hidden">
      <div className="mb-10 text-center px-4">
        <h3 className="text-sm font-mono text-brand-500 uppercase tracking-widest mb-2">{content.label}</h3>
        <h2 className="text-3xl font-display font-bold">{content.title}</h2>
      </div>

      <div className="relative flex overflow-x-hidden group py-8">
        <div className="animate-marquee whitespace-nowrap flex gap-8 md:gap-16 items-center">
          {/* Duplicate the list a few times for seamless loop */}
          {[...technologies, ...technologies, ...technologies].map((tech, index) => (
            <div 
              key={index} 
              className="text-4xl md:text-6xl font-display font-bold text-white/5 hover:text-white/80 transition-colors duration-500 cursor-default select-none"
              style={{ transitionDelay: '0ms' }}
            >
              {tech}
            </div>
          ))}
        </div>

        <div className="absolute top-8 animate-marquee2 whitespace-nowrap flex gap-8 md:gap-16 items-center ml-8 md:ml-16">
           {[...technologies, ...technologies, ...technologies].map((tech, index) => (
            <div 
              key={`clone-${index}`} 
              className="text-4xl md:text-6xl font-display font-bold text-white/5 hover:text-white/80 transition-colors duration-500 cursor-default select-none"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
      
      {/* CSS for marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 40s linear infinite;
        }
        .group:hover .animate-marquee,
        .group:hover .animate-marquee2 {
            animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};