import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import { education } from '@/data/portfolio';

export function Education() {
  return (
    <Section id="educacion">
      <SectionHeading
        eyebrow="// formación"
        title="Educación"
        subtitle="Mi formación académica y logros educativos"
      />

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card-hover p-7 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-6 h-6 text-primary-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                <p className="text-primary-400 font-medium mt-1">{edu.institution}</p>
                <div className="flex items-center gap-3 mt-2 text-sm text-neutral-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                  <span className="font-mono">{edu.period}</span>
                </div>
                {edu.status && (
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-success-500/10 border border-success-500/20">
                    <Award className="w-4 h-4 text-success-400" />
                    <span className="text-sm font-medium text-success-400">{edu.status}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
