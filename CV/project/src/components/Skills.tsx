import { motion } from 'framer-motion';
import { Section, SectionHeading } from './Section';
import { skillGroups } from '@/data/portfolio';

export function Skills() {
  return (
    <Section id="habilidades">
      <SectionHeading
        eyebrow="// habilidades"
        title="Habilidades Técnicas"
        subtitle="Tecnologías y herramientas que utilizo para construir soluciones"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, i) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card-hover p-6 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-white">{group.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800/60 border border-neutral-700/60 text-sm text-neutral-300 font-mono transition-all duration-300 hover:border-primary-500/40 hover:text-primary-300 hover:bg-primary-500/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
