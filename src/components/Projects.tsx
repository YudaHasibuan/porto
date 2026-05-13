'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/* Custom SVG icon for Github */
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

type Project = {
  id: string;
  title: string;
  category: string;
  description: string | null;
  tech: string;
  link: string | null;
  github: string | null;
};

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="section-py w-full bg-[#0a0a0a] relative border-t border-white/5">
      <div className="section-container">
        <div className="section-header">
          <span className="label">03 / Selected Works</span>
          <h2 className="text-white mt-4">
            Featured <span className="text-slate-500 italic font-serif font-light">projects</span>.
          </h2>
        </div>

        <div className="flex flex-col gap-12">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
              className="group relative flex flex-col md:flex-row gap-8 lg:gap-16 items-center border border-white/5 bg-white/[0.01] rounded-2xl p-6 lg:p-10 transition-colors hover:bg-white/[0.03]"
            >
              {/* Project Image */}
              <div className="w-full md:w-1/2 aspect-video rounded-xl overflow-hidden relative bg-[#111] border border-white/10">
                {project.imageUrl ? (
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-slate-600 font-mono tracking-widest text-sm">PROJECT PREVIEW</span>
                    </div>
                    {/* Simulated UI elements */}
                    <div className="absolute top-4 left-4 right-4 h-4 rounded-full bg-white/5" />
                    <div className="absolute top-12 left-4 w-1/3 h-20 rounded-lg bg-white/5" />
                    <div className="absolute top-12 right-4 w-1/2 h-32 rounded-lg bg-white/5" />
                  </>
                )}
              </div>

              {/* Project Info */}
              <div className="w-full md:w-1/2 flex flex-col items-start">
                <span className="text-xs font-mono text-blue-500 mb-4 uppercase tracking-widest">
                  {project.category}
                </span>
                <h3 className="text-2xl lg:text-3xl text-white font-medium mb-4 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.split(',').map((t) => (
                    <span key={t.trim()} className="text-xs px-3 py-1 rounded-full border border-white/10 text-slate-300 bg-white/5">
                      {t.trim()}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 mt-auto">
                  <a href={project.link || '#'} className="flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors">
                    View Live Site <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a href={project.github || '#'} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <GithubIcon className="w-4 h-4" /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
