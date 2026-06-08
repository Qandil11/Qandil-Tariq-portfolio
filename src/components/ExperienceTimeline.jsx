import { BriefcaseBusiness } from 'lucide-react';
import { experiences } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section">
      <SectionHeading eyebrow="Experience" title="Delivery leadership across complex Android products" />
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="relative border-l border-accent-400/25 pl-6 sm:pl-9">
          {experiences.map((item) => (
            <article key={`${item.company}-${item.period}`} className="timeline-item">
              <div className="absolute -left-[17px] flex h-8 w-8 items-center justify-center rounded-full border border-accent-400/50 bg-navy-900 text-accent-300">
                <BriefcaseBusiness size={16} />
              </div>
              <div className="card">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.company}</h3>
                    <p className="mt-1 text-accent-300">{item.role}</p>
                  </div>
                  <div className="text-left text-sm text-slate-400 sm:text-right">
                    <p>{item.period}</p>
                    <p>{item.location}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
