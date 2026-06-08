import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_34%),linear-gradient(180deg,#07111f_0%,#0b1728_58%,#07111f_100%)]" />
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-5 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="animate-fadeUp">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-400/10 px-4 py-2 text-sm text-accent-300">
            <MapPin size={16} />
            {profile.location}
          </div>
          <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-2xl font-medium text-accent-300 sm:text-3xl">{profile.title}</p>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{profile.subtitle}</p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            Senior Android Engineer with 13+ years of experience building scalable, high-quality mobile applications using Kotlin,
            Java, Jetpack Compose, MVVM, Coroutines, Clean Architecture, Firebase, Google Cloud, and Kotlin Multiplatform.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="btn-primary" href={profile.cvUrl} download>
              <Download size={18} />
              Download CV
            </a>
            <a className="btn-secondary" href="#projects">
              <ArrowDown size={18} />
              View Projects
            </a>
            <a className="btn-secondary" href="#contact">
              <Mail size={18} />
              Contact Me
            </a>
          </div>
          <div className="mt-8 flex gap-3">
            <a className="icon-link" href={`mailto:${profile.email}`} aria-label="Email Qandil Tariq">
              <Mail size={19} />
            </a>
            <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <Linkedin size={19} />
            </a>
            <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <Github size={19} />
            </a>
          </div>
        </div>
        <div className="animate-fadeUp lg:justify-self-end" style={{ animationDelay: '120ms' }}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[430px] overflow-hidden rounded border border-white/12 bg-navy-900 shadow-glow">
            <div className="absolute inset-5 border border-accent-400/25" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-accent-400/18 to-transparent" />
            <div className="flex h-full flex-col justify-end p-8">
              <div className="mb-auto mt-8 flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-white/8 text-4xl font-semibold text-white">
                QT
              </div>
              <p className="text-sm uppercase tracking-[0.24em] text-accent-300">Profile Image</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Mobile architecture, product craft, and delivery leadership.</h2>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Replace this panel with a professional portrait or keep it as a refined initials treatment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
