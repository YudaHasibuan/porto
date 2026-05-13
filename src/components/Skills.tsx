'use client';

import { motion } from 'framer-motion';
import { Database, LayoutTemplate, BrainCircuit, Server, Wrench, Code2, Globe, Cpu } from 'lucide-react';

type Skill = {
  id: string;
  name: string;
  category: string;
  order: number;
};

const CATEGORY_ICONS: Record<string, any> = {
  'Frontend': LayoutTemplate,
  'Backend': Server,
  'Database': Database,
  'Tools': Wrench,
  'AI/ML': BrainCircuit,
  'AI & Machine Learning': BrainCircuit,
  'Tools/DevOps': Wrench,
};

export default function Skills({ skills }: { skills: Skill[] }) {
  // Group skills by category
  const categories = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  // Sort skills within each category by 'order'
  Object.keys(categories).forEach(cat => {
    categories[cat].sort((a, b) => a.order - b.order);
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="skills" className="section-py w-full bg-[#121212] relative border-t border-white/5">
      <div className="section-container">
        <div className="section-header text-center flex flex-col items-center">
          <span className="label">02 / Expertise</span>
          <h2 className="text-white mt-4">
            Tools of the <span className="text-slate-500 italic font-serif font-light">trade</span>.
          </h2>
          <p className="mt-6 text-center max-w-2xl text-slate-400">
            A comprehensive overview of the technologies and frameworks I use to build robust, scalable, and intelligent applications.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {Object.entries(categories).map(([cat, catSkills], idx) => {
            const Icon = CATEGORY_ICONS[cat] || Code2;
            return (
              <motion.div 
                key={cat}
                variants={cardVariants}
                className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-medium mb-4 text-lg tracking-wide">{cat}</h3>
                <ul className="flex flex-col gap-3">
                  {catSkills.map((skill) => (
                    <li key={skill.id} className="flex items-center gap-2 text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
