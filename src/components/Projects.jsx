import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

export default function Projects() {
  return (
    <section id="projects" className="section bg-navy-900/65">
      <SectionHeading eyebrow="Featured Projects" title="Selected Android and mobile architecture work">
        A focused set of health, fintech, mobility, OCR, KMP, and enterprise Android projects.
      </SectionHeading>
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {projects.map((project) => (
          <article key={project.title} className="card flex h-full flex-col">
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="badge">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              {/* Update these placeholder links per project when live demos or repositories are available. */}
              <a className="mini-button" href="#contact">
                <ExternalLink size={15} />
                Details
              </a>
              <a className="mini-button" href="#contact">
                <Github size={15} />
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
