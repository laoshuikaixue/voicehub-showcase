import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Radio, Clock, Shield, Database, Music, Download, BarChart3, Bell, Smartphone, Cpu } from 'lucide-react';

// Icon mapping
const iconMap: Record<string, any> = {
  "Smart Requests": Music,
  "Schedule Manager": Clock,
  "Role-Based Access": Shield,
  "Real-time Notifications": Bell,
  "Data Analytics": BarChart3,
  "Modern Stack": Database,
  "Hi-Res Audio": Download,
  // CN mapping
  "智能点歌系统": Music,
  "排期管理": Clock,
  "权限控制": Shield,
  "实时通知": Bell,
  "数据安全": Database,
  "现代交互体验": Smartphone,
  "高解析音质": Download
};

// Layout mapping
const colSpanMap: Record<number, string> = {
  0: "col-span-12 md:col-span-8",
  1: "col-span-12 md:col-span-4",
  2: "col-span-12 md:col-span-4",
  3: "col-span-12 md:col-span-4",
  4: "col-span-12 md:col-span-4",
  5: "col-span-12 md:col-span-6",
  6: "col-span-12 md:col-span-6",
};

interface FeaturesProps {
    lang: string;
    content: any;
}

export const Features: React.FC<FeaturesProps> = ({ lang, content }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  
  // Text Reveal Animation logic
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: headerScroll } = useScroll({
    target: headerRef,
    offset: ["start center", "end center"]
  });
  
  const textFill = useTransform(headerScroll, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-24 relative">
          {/* Sticky/Parallax Header Effect */}
          <div className="relative">
              <h2 className="text-5xl md:text-7xl font-display font-bold mb-4 text-outline leading-tight">
                {content.title1} <br/>
                {content.title2}
              </h2>
              <motion.div 
                className="absolute top-0 left-0 w-full h-full overflow-hidden"
                style={{ height: textFill }}
              >
                 <h2 className="text-5xl md:text-7xl font-display font-bold mb-4 text-white leading-tight">
                    {content.title1} <br/>
                    <span className="text-brand-500">{content.title2}</span>
                 </h2>
              </motion.div>
          </div>
          
          <motion.p 
            className="text-white/60 text-lg max-w-2xl mt-8 ml-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {content.subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {content.cards.map((feature: any, index: number) => {
            const Icon = iconMap[feature.title] || Database;
            const colSpan = colSpanMap[index] || "col-span-12 md:col-span-4";
            
            return (
                <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`${colSpan} group relative overflow-hidden rounded-3xl border border-white/10 bg-dark-900 p-8 hover:border-white/20 transition-all duration-500`}
                >
                <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-500 group-hover:text-black transition-all duration-300 transform group-hover:rotate-3 group-hover:scale-110">
                            <Icon className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 group-hover:translate-x-1 transition-transform duration-300">{feature.title}</h3>
                        <p className="text-white/50 leading-relaxed group-hover:text-white/80 transition-colors">{feature.description}</p>
                    </div>
                    
                    {/* Decorative visual elements per card */}
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-4">
                        <div className="w-0 h-full bg-brand-500 group-hover:w-full transition-all duration-700 ease-out" />
                    </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-brand-500/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};