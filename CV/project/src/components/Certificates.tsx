import { motion } from 'framer-motion';
import { Award, Eye, FileImage } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import { certificates } from '@/data/portfolio';

export function Certificates() {
  return (
    <Section id="certificados">
      <SectionHeading
        eyebrow="// certificados"
        title="Certificados"
        subtitle="Certificaciones y logros profesionales obtenidos"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card-hover overflow-hidden group"
          >
            {/* Certificate image area */}
            <div className="relative aspect-[4/3] bg-gradient-to-br from-neutral-800/40 to-neutral-900/40 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-20" />
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative z-10 text-center p-6"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/20 flex items-center justify-center mx-auto mb-4">
                  <FileImage className="w-8 h-8 text-primary-400" />
                </div>
                <p className="font-mono text-xs text-neutral-500">certificado.png</p>
              </motion.div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/10 transition-all duration-500 flex items-center justify-center">
                <a
                  href={cert.imagePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-0 group-hover:opacity-100 transition-all duration-300 btn-primary text-sm py-2 px-4"
                >
                  <Eye className="w-4 h-4" />
                  Ver certificado
                </a>
              </div>
            </div>

            {/* Certificate info */}
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-accent-400" />
                <span className="text-xs font-mono text-accent-400 uppercase tracking-wide">{cert.title}</span>
              </div>
              <h3 className="text-base font-bold text-white">{cert.subtitle}</h3>
              <p className="text-sm text-neutral-500 mt-1">{cert.institution}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
