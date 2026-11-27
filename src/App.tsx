import { LanguageProvider } from './Context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { WhyMe } from './components/WhyMe';
import { Contact } from './components/Contact';

export function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-neutral-950 selection:bg-neutral-900 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Services />
          <WhyMe />
          <Contact />
        </main>
        <footer className="border-t border-neutral-200 py-8 text-xs text-neutral-500">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
            <span>Tomás Raspo</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </footer>
      </div>
    </LanguageProvider>
  );
}

export default App;