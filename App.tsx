import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { TechStack } from './components/TechStack';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Github, Music, ArrowUpRight } from 'lucide-react';
import { translations } from './lib/translations';
import logoDark from './assets/voicehub-icon-dark.png';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isLoaded, setIsLoaded] = useState(false);

  // Mixed content configuration based on user requirements
  const content = {
    nav: translations['en'].nav,
    hero: {
      badge: "System v1.3.0",
      title1: "VoiceHub",
      title2: "声动校园",
      subtitle: "一个现代化的校园广播站点歌平台，用于高效收集点歌请求与编排广播节目。",
    },
    showcase: translations['cn'].showcase, // Dashboard elements in Chinese
    features: translations['cn'].features, // Introduction/Features in Chinese
    tech: {
        label: "Architecture",
        title: "Full-Stack Power" // Keep English
    },
    footer: translations['en'].footer // Footer in English
  };

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-dark-950 text-white selection:bg-brand-500 selection:text-dark-950 font-sans`}>
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-500 origin-left z-50 mix-blend-difference"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-4 md:px-6 py-6 flex justify-between items-center text-white pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl font-display font-bold tracking-tighter pointer-events-auto flex items-center gap-2 mix-blend-difference"
        >
          <img src={logoDark} alt="VoiceHub" className="w-8 h-8 object-contain" />
          <Music className="w-6 h-6 text-brand-500 hidden" />
          VoiceHub
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="pointer-events-auto flex items-center gap-3"
        >
          {/* Language Switcher Removed */}

          <a 
            href="https://github.com/laoshuikaixue/VoiceHub" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black backdrop-blur-md transition-all duration-300 group"
          >
            <Github className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">{content.nav.github}</span>
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </nav>

      <main className="relative overflow-hidden">
        {/* Background Noise/Texture */}
        <div className="fixed inset-0 opacity-[0.04] pointer-events-none z-0" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
        </div>

        <Hero isLoaded={isLoaded} lang="mixed" content={content.hero} />
        <InteractiveShowcase lang="cn" content={content.showcase} />
        <Features lang="cn" content={content.features} />
        <TechStack lang="en" content={content.tech} />
        <Footer lang="en" content={content.footer} />
      </main>
    </div>
  );
}