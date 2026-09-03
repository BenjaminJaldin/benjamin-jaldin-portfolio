import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import { experiences } from '@/data/portfolio';

export function Experience() {
  return (
    <Section id="experiencia">
      <SectionHeading
        eyebrow="// trayectoria"
        title="Experiencia Laboral"
        subtitle="Mi recorrido profesional y los roles que he desempeñado"
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-neutral-700 to-transparent md:-translate-x-1/2" />

        {experiences.map((exp, i) => (
          <motion.div
            key={exp.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`relative flex items-start gap-6 mb-10 ${
              i % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''
            }`}
          >
            {/* Dot */}
            <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary-500 border-4 border-neutral-950 -translate-x-1/2 mt-6 z-10 shadow-lg shadow-primary-500/30" />

            {/* Spacer for desktop alternating layout */}
            <div className="hidden md:block flex-1" />

            {/* Card */}
            <div className="flex-1 pl-12 md:pl-0 md:px-8">
              <div className="glass-card-hover p-6">
                <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <span className="font-mono text-sm font-semibold text-primary-400">{exp.year}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{exp.title}</h3>
                {exp.description && (
                  <p className="text-sm text-neutral-400 mb-3">{exp.description}</p>
                )}
                <ul className={`space-y-1.5 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                  {exp.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-neutral-400 md:inline-flex md:flex-row-reverse">
                      <Briefcase className="w-3.5 h-3.5 text-accent-400 mt-1 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
