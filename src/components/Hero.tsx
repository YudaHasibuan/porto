'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Code2, ArrowUpRight, CheckCircle2, FileDown } from 'lucide-react';

export default function Hero({ resumeUrl }: { resumeUrl?: string | null }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yVisuals = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const revealVariants = {
    hidden: { y: "100%" },
    visible: { 
      y: 0, 
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen w-full flex items-center bg-[#0a0a0a] pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle Premium Background Mesh */}
      <div className="bg-mesh" />

      <div className="section-container w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* ═══ LEFT: TYPOGRAPHY ═══ */}
        <motion.div 
          style={{ y: yText, opacity }}
          className="flex-1 w-full max-w-2xl lg:max-w-none"
        >
          {/* Subtle Label */}
          <div className="flex items-center gap-4 mb-8 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="h-px bg-blue-500" 
            />
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span className="text-blue-500 font-medium tracking-widest uppercase text-xs">
                Yuda Hasibuan
              </span>
            </motion.div>
          </div>

          {/* Main Headline */}
          <div className="mb-8 flex flex-col gap-2">
            <div className="overflow-hidden pb-2">
              <motion.h1
                variants={revealVariants}
                initial="hidden"
                animate="visible"
                className="text-white"
              >
                Engineering
              </motion.h1>
            </div>
            <div className="overflow-hidden pb-2">
              <motion.h1
                variants={revealVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 }}
                className="text-white flex flex-wrap items-center gap-4"
              >
                <span className="text-slate-500 font-serif italic font-light">the</span> future.
              </motion.h1>
            </div>
          </div>

          {/* Sub Headline */}
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="mb-12 text-lg text-slate-400 max-w-lg leading-relaxed"
          >
            Informatics student & AI Developer building scalable, intelligent digital experiences with clean architecture.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <a href="#projects" className="btn-primary group">
              View Work
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </a>
            
            <div className="flex items-center gap-4">
              <a href="#about" className="btn-outline">
                More About Me
              </a>
              
              {resumeUrl && (
                <a 
                  href={resumeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                    <FileDown size={16} />
                  </div>
                  Download CV
                </a>
              )}
            </div>
          </motion.div>
          
          {/* Scroll Down */}
          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="flex items-center gap-4 mt-20 opacity-50 hidden md:flex"
            >
              <span className="text-[10px] text-white uppercase tracking-[0.3em]">
                Scroll Down
              </span>
              <div className="relative w-16 h-px bg-white/20 overflow-hidden">
                <motion.div
                  animate={{ x: [-64, 64] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 left-0 w-full h-full bg-white"
                />
              </div>
          </motion.div>
        </motion.div>

        {/* ═══ RIGHT: FLOATING VISUALS ═══ */}
        <motion.div 
          style={{ y: yVisuals, opacity }}
          className="flex-1 w-full relative hidden lg:block h-[500px]"
        >
          {/* Main Code Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50, rotate: -5 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] glass-panel p-6 z-20"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-white">Full Stack Dev</h3>
                <p className="text-xs text-slate-400">main.ts</p>
              </div>
            </div>
            <div className="font-mono text-sm text-slate-300 leading-relaxed">
              <span className="text-purple-400">export const</span> <span className="text-blue-300">developer</span> = {'{'}
              <br/>
              &nbsp;&nbsp;name: <span className="text-green-300">'Yuda'</span>,
              <br/>
              &nbsp;&nbsp;skills: [<span className="text-green-300">'AI'</span>, <span className="text-green-300">'React'</span>],
              <br/>
              &nbsp;&nbsp;status: <span className="text-green-300">'Online'</span>
              <br/>
              {'}'};
            </div>
          </motion.div>

          {/* Floating Accents Cards */}
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [5, 7, 5] 
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-4 w-[200px] glass-panel p-4 z-10 border-blue-500/20"
          >
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                 <CheckCircle2 className="w-4 h-4 text-green-400" />
               </div>
               <div>
                 <p className="text-xs text-white font-medium">System Scalable</p>
                 <p className="text-[10px] text-slate-400">100% optimized</p>
               </div>
             </div>
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, 20, 0],
              rotate: [-10, -12, -10] 
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 left-0 w-[220px] glass-panel p-4 z-30"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">AI Integration</span>
              <span className="text-xs text-purple-400 font-medium">+99%</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "90%" }}
                transition={{ duration: 1.5, delay: 2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500" 
              />
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
