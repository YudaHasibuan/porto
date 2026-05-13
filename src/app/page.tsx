import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

import { getProjects } from '@/app/actions/project';
import { getExperiences } from '@/app/actions/experience';
import { getAbout } from '@/app/actions/about';
import { getSkills } from '@/app/actions/skill';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [projects, experiences, about, skills] = await Promise.all([
    getProjects(),
    getExperiences(),
    getAbout(),
    getSkills(),
  ]);

  return (
    <>
      <Navbar />

      <main className="w-full bg-[#0a0a0a]">
        <Hero resumeUrl={about?.resumeUrl} />
        <About data={about} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Experience experiences={experiences} />

        {/* ── Contact ── */}
        <section id="contact" className="section-py w-full bg-[#0a0a0a] relative border-t border-white/5">
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <span className="label">05 / Contact</span>
                <h2 className="text-white mt-4 text-4xl lg:text-5xl">
                  Let's build something <span className="text-slate-500 italic font-serif font-light">great</span>.
                </h2>
                <p className="mt-8 text-slate-400 max-w-lg text-lg leading-relaxed">
                  I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
                
                <div className="mt-12 space-y-6">
                  <div className="flex items-center gap-4 text-white group cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                      <span className="text-xl">📧</span>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">Email me at</p>
                      <p className="font-medium group-hover:text-blue-400 transition-colors">hello@yudahasibuan.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white group cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                      <span className="text-xl">📍</span>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">Location</p>
                      <p className="font-medium group-hover:text-blue-400 transition-colors">Pekanbaru, Indonesia</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#111111] border border-white/5 rounded-3xl p-8 lg:p-10 shadow-2xl">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
