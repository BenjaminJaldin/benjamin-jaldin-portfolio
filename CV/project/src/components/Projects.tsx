import { useRef } from 'react';
import { AlertCircle, ArrowUpRight, ChevronDown, Lightbulb, Maximize2, TrendingUp, Wrench, X } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import { projects, type Project } from '@/data/portfolio';

function ProjectImage({ image, title }: { image: NonNullable<Project['image']>; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const base = '/assets/proyectos/' + image.file;
  const full = base + '.webp';

  return (
    <>
      <button type="button" className="project-preview" onClick={() => dialog.current?.showModal()}
        aria-label={`Ampliar captura de ${title}`} aria-haspopup="dialog">
        <img src={base + '-768.webp'} srcSet={`${base}-768.webp 768w, ${full} ${image.width}w`}
          sizes="(min-width: 1280px) 580px, (min-width: 768px) 46vw, 90vw"
          width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
        <span className="preview-action"><Maximize2 size={15} /> Ampliar captura</span>
      </button>
      <dialog className="project-dialog" ref={dialog} aria-label={`Captura de ${title}`}
        onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
        <div className="project-dialog-bar">
          <strong>{title}</strong>
          <button type="button" className="dialog-close" onClick={() => dialog.current?.close()} aria-label="Cerrar captura"><X size={22} /></button>
        </div>
        <img loading="lazy" src={full} alt={image.alt} width={image.width} height={image.height} />
        <a className="original-image" href={full} target="_blank" rel="noreferrer">Abrir imagen original <ArrowUpRight size={15} /></a>
      </dialog>
    </>
  );
}

export function Projects() {
  return (
    <Section id="proyectos">
      <SectionHeading title="Proyectos destacados" />
      <div className="grid gap-8">
        {projects.map(project => (
          <article id={project.id} key={project.id} className="project-card">
            <div className={project.image ? 'project-intro has-preview' : 'project-intro'}>
              <div>
                <p className="project-category">{project.category}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
              {project.image && <ProjectImage title={project.title} image={project.image} />}
            </div>
            <details className="project-details" open={project.id === 'naxos'}>
              <summary aria-label={`Detalles del proyecto ${project.title}`}>
                <span className="when-closed">Ver detalles del proyecto</span>
                <span className="when-open">Ocultar detalles</span>
                <ChevronDown size={18} />
              </summary>
              <div className="project-specs">
                <div className="spec-context">
                  <div className="spec-problem"><h4><AlertCircle size={17} /> Problema</h4><p>{project.problem}</p></div>
                  <div className="spec-solution"><h4><Lightbulb size={17} /> Solución</h4><p>{project.solution}</p></div>
                </div>
                <h4 className="spec-tech-heading"><Wrench size={17} /> Tecnologías</h4>
                <ul className="project-tech">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
                <div className="spec-results">
                  <h4><TrendingUp size={18} /> Resultados por mejora</h4>
                  <dl>{project.improvements.map(item => (
                    <div key={item.change}><dt>{item.change}</dt><dd>{item.result}</dd></div>
                  ))}</dl>
                </div>
              </div>
            </details>
          </article>
        ))}
      </div>
    </Section>
  );
}
