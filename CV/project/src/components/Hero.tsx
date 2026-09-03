import { motion } from 'framer-motion';
import { Download, FolderOpen, Mail, MapPin, Cpu, Sparkles } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';

const codeLines = [
  { text: 'const developer = {', indent: 0, color: 'text-neutral-500' },
  { text: 'nombre: "Benjamín Jaldin",', indent: 1, color: 'text-accent-400' },
  { text: 'rol: "Ingeniero Informático",', indent: 1, color: 'text-accent-400' },
  { text: 'stack: ["Python", "React", "Supabase"],', indent: 1, color: 'text-primary-400' },
  { text: 'passion: "Automatización",', indent: 1, color: 'text-accent-400' },
  { text: 'disponible: true', indent: 1, color: 'text-success-400' },
  { text: '};', indent: 0, color: 'text-neutral-500' },
];

export function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 pb-16 lg:min-h-screen"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute top-1/4 left-1/4 hidden h-96 w-96 rounded-full bg-primary-500/10 blur-[120px] animate-pulse-glow md:block" />
      <div className="absolute bottom-1/4 right-1/4 hidden h-96 w-96 rounded-full bg-accent-500/10 blur-[120px] animate-pulse-glow md:block" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success-500" />
              </span>
              <span className="text-sm font-medium text-primary-300">Disponible para nuevos proyectos</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight text-balance"
            >
              BENJAMÍN IVÁN
              <br />
              <span className="gradient-text">JALDIN ORDOIZA</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 font-mono text-sm md:text-base text-neutral-400"
            >
              <span className="text-primary-400">~</span>
              <span>Ingeniero Informático</span>
              <span className="text-neutral-600">|</span>
              <span>Desarrollo Web</span>
              <span className="text-neutral-600">|</span>
              <span>Automatización</span>
              <span className="text-neutral-600">|</span>
              <span>Backend</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 text-neutral-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 text-balance"
            >
              {personalInfo.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start"
            >
              <a href={personalInfo.cvPath} download className="btn-primary w-full sm:w-auto">
                <Download className="w-4 h-4" />
                Descargar Currículum
              </a>
              <button onClick={() => scrollTo('#proyectos')} className="btn-secondary w-full sm:w-auto">
                <FolderOpen className="w-4 h-4" />
                Ver proyectos
              </button>
              <button onClick={() => scrollTo('#contacto')} className="btn-secondary w-full sm:w-auto">
                <Mail className="w-4 h-4" />
                Contactarme
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 flex items-center justify-center lg:justify-start gap-2 text-sm text-neutral-500"
            >
              <MapPin className="w-4 h-4 text-primary-400" />
              {personalInfo.location}
            </motion.div>
          </div>

          {/* Right: Code terminal visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-3xl blur-2xl" />

            {/* Terminal window */}
            <div className="relative glass-card overflow-hidden shadow-2xl">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800 bg-neutral-900/80">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-error-500/80" />
                  <div className="w-3 h-3 rounded-full bg-warning-500/80" />
                  <div className="w-3 h-3 rounded-full bg-success-500/80" />
                </div>
                <span className="ml-3 font-mono text-xs text-neutral-500">developer.ts — bjaldin@portfolio</span>
              </div>

              {/* Code body */}
              <div className="p-6 font-mono text-sm leading-relaxed">
                <div className="flex gap-4">
                  {/* Line numbers */}
                  <div className="select-none text-neutral-700 text-right">
                    {codeLines.map((_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                    <div>{codeLines.length + 1}</div>
                  </div>
                  {/* Code */}
                  <div className="flex-1">
                    {codeLines.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.8 + i * 0.15 }}
                        className={`${line.color}`}
                        style={{ paddingLeft: `${line.indent * 1.5}rem` }}
                      >
                        {line.text}
                      </motion.div>
                    ))}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.8 + codeLines.length * 0.15 }}
                      className="text-primary-400"
                    >
                      <span className="animate-blink">▊</span>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between px-4 py-2 border-t border-neutral-800 bg-neutral-900/80 text-xs font-mono text-neutral-500">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-primary-400" />
                  <span>TypeScript</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-accent-400" />
                  <span>UTF-8</span>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -right-5 glass-card px-4 py-2.5 flex items-center gap-2 shadow-xl"
            >
              <span className="text-2xl font-mono font-bold gradient-text">{'</>'}</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-5 -left-5 glass-card px-4 py-2.5 flex items-center gap-2 shadow-xl"
            >
              <span className="font-mono text-sm text-accent-400">npm run build</span>
              <span className="text-success-400">✓</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-neutral-600 lg:flex"
      >
        <span className="text-xs font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-9 rounded-full border-2 border-neutral-700 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-primary-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
