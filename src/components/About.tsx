'use client';

import { motion } from 'framer-motion';

type AboutData = {
  title: string;
  bio: string;
  imageUrl?: string | null;
};

export default function About({ data }: { data?: AboutData | null }) {
  if (!data) return null;

  return (
    <section id="about" className="section-py w-full bg-[#0a0a0a] relative border-t border-white/5">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1"
          >
            <div className="section-header !text-left !mb-8">
              <span className="label">01 / About Me</span>
              <h2 className="text-white mt-4 leading-tight">
                {data.title.split(' ').map((word, i) => {
                  if (i === data.title.split(' ').length - 1) {
                    return <span key={i} className="text-slate-500 italic font-serif font-light">{word}</span>;
                  }
                  return word + ' ';
                })}
              </h2>
            </div>
            
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed whitespace-pre-wrap">
              {data.bio}
            </div>
            
            <div className="mt-10 flex gap-12">
              <div>
                <p className="text-4xl font-light text-white mb-2">3+</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Years<br/>Coding</p>
              </div>
              <div>
                <p className="text-4xl font-light text-white mb-2">15+</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Projects<br/>Completed</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual / Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-blue-500/10 rounded-2xl rotate-6 scale-105 border border-blue-500/20 transition-transform duration-500 hover:rotate-12" />
              <div className="absolute inset-0 glass-panel overflow-hidden group rounded-2xl border border-white/10">
                <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center relative">
                  {data.imageUrl ? (
                    <img src={data.imageUrl} alt="Profile" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="text-center">
                      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] mix-blend-overlay" />
                      <span className="text-slate-600 font-mono text-sm tracking-widest">NO IMAGE</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
