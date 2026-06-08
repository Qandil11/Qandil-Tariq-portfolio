import { skills } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section bg-navy-900/65">
      <SectionHeading eyebrow="Skills" title="Mobile, cloud, AI, and delivery toolchain" />
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {skills.map((skillGroup) => (
          <div key={skillGroup.group} className="card">
            <h3 className="text-xl font-semibold text-white">{skillGroup.group}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {skillGroup.items.map((skill) => (
                <span key={skill} className="badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
