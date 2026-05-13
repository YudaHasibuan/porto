'use client';

import { motion } from 'framer-motion';

type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  date: string;
  description: string;
};

export default function Experience({ experiences }: { experiences: ExperienceItem[] }) {
  return (
    <section id="experience" className="section-py w-full bg-[#121212] relative border-t border-white/5">
      <div className="section-container max-w-4xl">
        <div className="section-header text-center flex flex-col items-center">
          <span className="label">04 / Journey</span>
          <h2 className="text-white mt-4">
            My <span className="text-slate-500 italic font-serif font-light">experience</span>.
          </h2>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:border-l-0">
          {/* Center line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

          {experiences.length === 0 ? (
            <div className="text-center py-10 text-slate-500 italic">
              Experience history coming soon...
            </div>
          ) : (
            experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative flex flex-col md:flex-row justify-between items-start md:items-center w-full mb-16 last:mb-0 pl-8 md:pl-0"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-[5px] w-[10px] h-[10px] rounded-full bg-blue-500 outline outline-4 outline-[#121212] z-10" />

                  {/* Left Side (Desktop) */}
                  <div className={`md:w-1/2 flex ${isEven ? 'md:justify-end md:pr-16' : 'md:order-2 md:justify-start md:pl-16'}`}>
                    <div className="glass-panel p-6 w-full text-left">
                      <span className="text-blue-500 font-mono text-xs tracking-widest block mb-2">{exp.date}</span>
                      <h3 className="text-white text-xl font-medium mb-1">{exp.role}</h3>
                      <p className="text-slate-400 text-sm mb-4">{exp.company}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                  
                  {/* Empty Side (Desktop space filler) */}
                  <div className={`hidden md:block w-1/2 ${isEven ? 'order-2' : 'order-1'}`} />
                  
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
