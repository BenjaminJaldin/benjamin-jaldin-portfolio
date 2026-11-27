import { motion } from 'framer-motion';
import { Check, User } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import { aboutCards, aboutText, projects } from '@/data/portfolio';

export function About() {
  return (
    <Section id="sobre-mi">
      <SectionHeading eyebrow="// sobre mí" title="Sobre mí" />

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Left: Profile card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <div className="glass-card p-8 text-center">
            <div className="relative inline-block mb-6">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto glow">
                <User className="w-14 h-14 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-neutral-900 border border-neutral-700 rounded-full px-3 py-1">
                <span className="text-xs font-mono text-success-400">● online</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-white">Benjamín Jaldin</h3>
            <p className="text-primary-400 font-mono text-sm mt-1">Ingeniero Informático</p>
            <div className="mt-6 pt-6 border-t border-neutral-800 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold gradient-text">5+</div>
                <div className="text-xs text-neutral-500 mt-1">Años de experiencia</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">{projects.length}</div>
                <div className="text-xs text-neutral-500 mt-1">Proyectos clave</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">∞</div>
                <div className="text-xs text-neutral-500 mt-1">Aprendizaje</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Description + cards */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3"
        >
          <p className="text-lg text-neutral-300 leading-relaxed mb-8">{aboutText}</p>

          <div className="grid sm:grid-cols-2 gap-3">
            {aboutCards.map((card, i) => (
              <motion.div
                key={card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-hover flex items-center gap-3 p-4"
              >
                <div className="w-8 h-8 rounded-lg bg-success-500/15 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-success-400" />
                </div>
                <span className="text-sm font-medium text-neutral-200">{card}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
