import { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, Github, MapPin } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/portfolio';
import { AuroraBars } from './AuroraBars';

export function Hero() {
  const art = useRef<HTMLAnchorElement>(null);
  const visible = useInView(art);
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="portfolio-cover">
      <div className="cover-layout">
        <div>
          <p className="cover-role">Ingeniero informático</p>
          <h1 className="cover-name">Benjamín Iván<br/><span>Jaldin Ordoiza</span></h1>
          <p className="cover-summary">Desarrollo plataformas web y automatizo procesos de trabajo, desde la gestión de inventario hasta la digitalización de documentos.</p>
          <div className="cover-actions">
            <a className="btn-primary" href={personalInfo.cvPath} download><Download size={17}/> Descargar CV</a>
            <a className="btn-secondary" href={socialLinks.github}><Github size={17}/> GitHub <ArrowUpRight size={15}/></a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-neutral-400"><MapPin size={15}/> {personalInfo.location}</p>
        </div>
        <a className="feature-print" href="#naxos" ref={art} aria-label="Ver proyecto NAXOS, plataforma de gestión">
          <div className="print-art" aria-hidden="true">
            {visible && !reduce && <AuroraBars colors={['#caff72','#73e3b5','#436cf3','#2638ac','#182658']} background="transparent" barCount={30} speed={0.46} gap={2}/>}
            <span className="print-mark">NAXOS</span>
          </div>
          <div className="print-caption"><span>Plataforma de gestión</span><ArrowDownRight size={24}/></div>
        </a>
      </div>
      <a className="cover-index" href="#proyectos">Explorar proyectos <ArrowDownRight size={16}/></a>
    </section>
  );
}
