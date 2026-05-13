'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Framer Motion Variants
  const navVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: -10, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-4 bg-[#111111]/90 backdrop-blur-xl border-b border-[#27272a]'
          : 'py-8 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="section-container flex justify-between items-center w-full">
        {/* Logo */}
        <motion.a variants={itemVariants} href="#" className="font-semibold text-lg tracking-tight text-white flex items-center overflow-hidden">
          <span className="relative">
            Yuda<span className="text-blue-500">.</span>
            {/* Logo hover line */}
            <span className="absolute bottom-0 left-0 w-full h-px bg-white origin-right scale-x-0 transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
          </span>
        </motion.a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <motion.a
                variants={itemVariants}
                key={link.label}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-300 py-2 group ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.label}
                {/* Active/Hover line indicator */}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-blue-500 transition-all duration-300 ease-out ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </motion.a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <motion.div variants={itemVariants} className="hidden md:block">
          <a href="#contact" className="relative group text-sm font-medium text-white px-5 py-2.5 overflow-hidden border border-[#27272a] rounded-sm block">
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">
              Contact Me
            </span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
          </a>
        </motion.div>

        {/* Mobile toggle */}
        <motion.div variants={itemVariants} className="md:hidden flex items-center">
          <button
            className="relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </motion.div>
      </div>

      {/* Fullscreen Minimal Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#111111] flex flex-col justify-center items-center"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <div key={link.label} className="overflow-hidden">
                  <motion.a
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1), duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-4xl font-medium text-slate-300 hover:text-white transition-colors relative group"
                  >
                    {link.label}
                    <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                </div>
              ))}
              
              <div className="overflow-hidden mt-8">
                <motion.a 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  href="#contact" 
                  onClick={() => setMenuOpen(false)} 
                  className="text-lg text-blue-500 font-medium hover:text-white transition-colors"
                >
                  Contact Me
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
