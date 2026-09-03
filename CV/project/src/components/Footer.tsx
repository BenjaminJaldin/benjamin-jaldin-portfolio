import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Terminal, ArrowUp } from 'lucide-react';
import { personalInfo, socialLinks, navLinks } from '@/data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-neutral-800/60 bg-neutral-950">
      <div className="absolute inset-0 bg-radial-glow opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <span className="font-mono font-bold text-white text-sm">
                BJ<span className="text-primary-400">.dev</span>
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">{personalInfo.name}</h3>
            <p className="text-primary-400 font-mono text-sm mt-1">{personalInfo.title}</p>
            <p className="text-sm text-neutral-500 mt-3 max-w-xs">
              Especializado en desarrollo web, automatización de procesos y soluciones backend.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wide mb-4 font-mono">
              Navegación
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-sm text-neutral-400 hover:text-primary-400 transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wide mb-4 font-mono">
              Conecta
            </h4>
            <div className="flex gap-3">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-neutral-800/60 border border-neutral-700/60 flex items-center justify-center text-neutral-400 hover:text-white hover:border-primary-500/40 hover:bg-primary-500/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-neutral-800/60 border border-neutral-700/60 flex items-center justify-center text-neutral-400 hover:text-white hover:border-primary-500/40 hover:bg-primary-500/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={socialLinks.email}
                className="w-11 h-11 rounded-xl bg-neutral-800/60 border border-neutral-700/60 flex items-center justify-center text-neutral-400 hover:text-white hover:border-primary-500/40 hover:bg-primary-500/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-neutral-500 mt-4">{personalInfo.location}</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500 font-mono">
            © {new Date().getFullYear()} {personalInfo.name}. Construido con React + Vite.
          </p>
          <motion.button
            whileHover={{ y: -3 }}
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-neutral-400 hover:text-primary-400 transition-colors group"
          >
            Volver arriba
            <span className="w-9 h-9 rounded-lg bg-neutral-800/60 border border-neutral-700/60 flex items-center justify-center group-hover:border-primary-500/40 transition-colors">
              <ArrowUp className="w-4 h-4" />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
