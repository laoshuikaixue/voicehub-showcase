import React from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { ArrowDown, Cpu } from 'lucide-react';

interface HeroProps {
  isLoaded: boolean;
  lang: string;
  content: any;
}

export const Hero: React.FC<HeroProps> = ({ isLoaded, lang, content }) => {
  const { scrollY } = useScroll();
  
  // Parallax effects for text layers
  const yTitle = useTransform(scrollY, [0, 500], [0, 150]);
  const ySubtitle = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.9]);

  // Animation variants for text reveal
  const textVariants: Variants = {
    hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
    visible: (i: number) => ({
      filter: "blur(0px)",
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 1.2,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center px-4 bg-dark-950 overflow-hidden">
      
      {/* Atmospheric Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />
      </div>
      
      {/* Bottom Fade for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent z-20 pointer-events-none" />

      {/* Main Content */}
      <motion.div 
        className="z-10 relative flex flex-col items-center text-center max-w-5xl"
        style={{ y: yTitle, opacity, scale }}
      >
        
        {/* Badge */}
        <motion.div 
          custom={0}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mb-8 inline-flex items-center gap-3 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-900/10 backdrop-blur-sm"
        >
          <Cpu className="w-3.5 h-3.5 text-brand-400" />
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-200">
            {content.badge}
          </span>
        </motion.div>

        {/* Title */}
        <h1 className="font-display font-bold tracking-tighter leading-[0.9] mb-8">
          {/* English Title - Syne font application via style if needed, or standard display font */}
          <motion.span 
            className="block text-6xl md:text-8xl lg:text-[8.5rem] text-white mix-blend-lighten mb-2 md:mb-4"
            custom={1} 
            initial="hidden" 
            animate="visible" 
            variants={textVariants}
          >
            {content.title1}
          </motion.span>
          
          {/* Chinese Title - Gradient */}
          <motion.span 
            className="block text-5xl md:text-7xl lg:text-[6.5rem] text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-200 to-brand-500 pb-4"
            custom={2} 
            initial="hidden" 
            animate="visible" 
            variants={textVariants}
          >
            {content.title2}
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.div 
            style={{ y: ySubtitle }}
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textVariants}
        >
            <p className="text-lg md:text-2xl text-white/50 max-w-2xl font-light leading-relaxed mx-auto tracking-wide">
            {content.subtitle}
            </p>
        </motion.div>

      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
        style={{ opacity }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div 
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

    </section>
  );
};