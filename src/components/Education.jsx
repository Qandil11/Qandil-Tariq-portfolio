import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading eyebrow="Education" title="Academic foundation in software, data, and AI" />
      <div className="mx-auto grid max-w-5xl gap-5 px-5 sm:px-6 md:grid-cols-2 lg:px-8">
        {education.map((item) => (
          <article key={item.degree} className="card">
            <GraduationCap className="text-accent-300" size={26} />
            <h3 className="mt-5 text-xl font-semibold text-white">{item.degree}</h3>
            <p className="mt-2 text-slate-300">{item.institution}</p>
            <p className="mt-1 text-sm text-accent-300">{item.year}</p>
            <p className="mt-5 text-sm leading-7 text-slate-300">Focus: {item.focus}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
