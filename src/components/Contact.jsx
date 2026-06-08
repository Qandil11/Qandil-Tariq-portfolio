import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

export default function Contact() {
  return (
    <section id="contact" className="section bg-navy-900/65">
      <SectionHeading eyebrow="Contact" title="Let's Connect">
        Open to Android engineering opportunities, technical collaboration, mobile architecture discussions, and Android/Kotlin
        hiring conversations.
      </SectionHeading>
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="card">
          <div className="grid gap-4 sm:grid-cols-2">
            <a className="contact-link" href={`mailto:${profile.email}`}>
              <Mail size={20} />
              {profile.email}
            </a>
            <a className="contact-link" href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <Phone size={20} />
              {profile.phone}
            </a>
            <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={20} />
              LinkedIn
            </a>
            <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={20} />
              GitHub
            </a>
          </div>
          <div className="mt-6 flex items-center gap-3 text-slate-300">
            <MapPin className="text-accent-300" size={20} />
            {profile.location}
          </div>
        </div>
      </div>
    </section>
  );
}
