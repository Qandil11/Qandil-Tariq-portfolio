import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import ExperienceTimeline from './components/ExperienceTimeline.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Advisory from './components/Advisory.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <ExperienceTimeline />
        <Projects />
        <Education />
        <Advisory />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
