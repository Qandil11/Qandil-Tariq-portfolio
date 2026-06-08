import SectionHeading from './SectionHeading.jsx';

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading eyebrow="About" title="Senior mobile engineering with architectural depth">
        Qandil is a senior mobile engineer with 13+ years of experience across fintech, healthcare, automotive, e-commerce, and
        enterprise mobility. She leads Android architecture decisions, Kotlin migrations, CI/CD improvements, health-focused app
        delivery, cloud integrations, and production-quality engineering practices. Her work combines hands-on Android expertise
        with technical leadership, mentoring, stakeholder communication, and a growing focus on AI-enabled mobile solutions.
      </SectionHeading>
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
        {[
          ['13+', 'Years building Android products'],
          ['5', 'Major industry domains'],
          ['KMP', 'Cross-platform mobile architecture'],
        ].map(([value, label]) => (
          <div key={label} className="metric-card">
            <p className="text-3xl font-semibold text-accent-300">{value}</p>
            <p className="mt-2 text-sm text-slate-300">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
