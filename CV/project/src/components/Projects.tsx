import { motion } from 'framer-motion';
import { Check, FolderGit2, AlertCircle, Lightbulb, TrendingUp, Wrench } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import { projects } from '@/data/portfolio';

export function Projects() {
  return (
    <Section id="proyectos">
      <SectionHeading
        eyebrow="// proyectos"
        title="Proyectos Destacados"
        subtitle="Soluciones tecnológicas reales construidas con impacto medible"
      />

      <div className="grid gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="glass-card overflow-hidden group"
          >
            {/* Header bar */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-neutral-800 bg-neutral-900/60">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/20 flex items-center justify-center">
                <FolderGit2 className="w-5 h-5 text-primary-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
              </div>
              <span className="font-mono text-xs text-neutral-500 hidden sm:block">
                {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
            </div>

            <div className="p-6 md:p-8">
              <p className="text-neutral-300 leading-relaxed mb-6">{project.description}</p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Problem */}
                {project.problem && (
                  <div className="rounded-xl bg-error-500/5 border border-error-500/15 p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-error-400" />
                      <h4 className="text-sm font-semibold text-error-400 uppercase tracking-wide">Problema</h4>
                    </div>
                    <p className="text-sm text-neutral-400">{project.problem}</p>
                  </div>
                )}

                {/* Solution */}
                {project.solution && (
                  <div className="rounded-xl bg-primary-500/5 border border-primary-500/15 p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-primary-400" />
                      <h4 className="text-sm font-semibold text-primary-400 uppercase tracking-wide">Solución</h4>
                    </div>
                    <p className="text-sm text-neutral-400">{project.solution}</p>
                  </div>
                )}
              </div>

              {/* Features */}
              {project.features && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wide mb-3">Funcionalidades</h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-neutral-400">
                        <Check className="w-4 h-4 text-success-400 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Wrench className="w-4 h-4 text-accent-400" />
                  <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wide">Tecnologías</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-neutral-800/60 border border-neutral-700/60 text-sm text-neutral-300 font-mono transition-all duration-300 hover:border-accent-500/40 hover:text-accent-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Results */}
              {project.results && (
                <div className="rounded-xl bg-gradient-to-r from-success-500/5 to-accent-500/5 border border-success-500/15 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-success-400" />
                    <h4 className="text-sm font-semibold text-success-400 uppercase tracking-wide">Resultados</h4>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {project.results.map((result) => (
                      <div key={result} className="flex items-center gap-2 text-sm text-neutral-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-success-400 flex-shrink-0" />
                        {result}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
