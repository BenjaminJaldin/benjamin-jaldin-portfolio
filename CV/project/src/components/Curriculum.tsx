import { motion } from 'framer-motion';
import { Download, FileText, Eye, X } from 'lucide-react';
import { useState } from 'react';
import { Section, SectionHeading } from './Section';
import { personalInfo } from '@/data/portfolio';

export function Curriculum() {
  const [showPdf, setShowPdf] = useState(false);

  return (
    <Section id="curriculum">
      <SectionHeading
        eyebrow="// cv"
        title="Mi Currículum"
        subtitle="Descarga o visualiza mi currículum completo en PDF"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <div className="glass-card p-8 md:p-12 text-center">
          {/* File icon */}
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-primary-500/20 rounded-2xl blur-2xl" />
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/20 flex items-center justify-center">
              <FileText className="w-10 h-10 text-primary-400" />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white">{personalInfo.name}</h3>
          <p className="text-primary-400 font-mono mt-1">{personalInfo.title}</p>

          {/* File info */}
          <div className="mt-6 inline-flex max-w-full items-center gap-2 rounded-lg border border-neutral-700/60 bg-neutral-800/60 px-4 py-2 font-mono text-sm text-neutral-400">
            <FileText className="w-4 h-4 text-accent-400" />
            <span className="truncate">CV_Benjamin_Jaldin_Ordoiza.pdf</span>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={personalInfo.cvPath} download className="btn-primary">
              <Download className="w-4 h-4" />
              Descargar CV PDF
            </a>
            <a
              href={personalInfo.cvPath}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary md:hidden"
            >
              <Eye className="w-4 h-4" />
              Ver CV online
            </a>
            <button onClick={() => setShowPdf(true)} className="btn-secondary hidden md:inline-flex">
              <Eye className="w-4 h-4" />
              Ver CV online
            </button>
          </div>
        </div>
      </motion.div>

      {/* PDF Viewer Modal */}
      {showPdf && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950 p-4 md:bg-neutral-950/90 md:backdrop-blur-md"
          onClick={() => setShowPdf(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Vista previa del currículum"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-4xl h-[85vh] glass-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-neutral-900/80">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-400" />
                <span className="font-mono text-sm text-neutral-300">CV_Benjamin_Jaldin_Ordoiza.pdf</span>
              </div>
              <button
                onClick={() => setShowPdf(false)}
                className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                aria-label="Cerrar currículum"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="w-full h-[calc(85vh-52px)] flex items-center justify-center bg-neutral-900">
              <iframe
                src={personalInfo.cvPath}
                className="w-full h-full"
                title="CV PDF Viewer"
              />
            </div>
          </motion.div>
        </div>
      )}
    </Section>
  );
}
