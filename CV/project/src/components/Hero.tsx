import { ArrowDownRight, ArrowUpRight, Download, Github, MapPin } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/portfolio';

export function Hero() {
  return (
    <section id="inicio" className="portfolio-cover">
      <div className="cover-layout">
        <div>
          <p className="cover-role">Ingeniero informático</p>
          <h1 className="cover-name">Benjamín Iván<br /><span>Jaldin Ordoiza</span></h1>
          <p className="mt-6 flex items-center gap-2 text-sm text-neutral-400"><MapPin size={15} /> {personalInfo.location}</p>
        </div>
        <div>
          <p className="cover-summary">Desarrollo plataformas web y automatizo procesos de trabajo, desde la gestión de inventario hasta la digitalización de documentos.</p>
          <div className="cover-actions">
            <a className="btn-primary" href={personalInfo.cvPath} download><Download size={17} /> Descargar CV</a>
            <a className="btn-secondary" href={socialLinks.github}><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </div>
      <a className="cover-index" href="#proyectos">Explorar proyectos <ArrowDownRight size={16} /></a>
    </section>
  );
}
