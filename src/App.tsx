import { LanguageProvider } from './Context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { WhyMe } from './components/WhyMe';
import { References } from './components/References';
import { Contact } from './components/Contact';

export function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen w-full overflow-x-clip bg-white text-neutral-950 selection:bg-neutral-900 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Services />
          <WhyMe />
          <References />
          <Contact />
        </main>
        <footer className="border-t border-neutral-200 py-8 text-xs text-neutral-500">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
            <span>Tomás Raspo</span>
            <a
              href="https://portafolio-comercial-steel.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1 text-[11px] font-medium tracking-wider text-neutral-800 uppercase hover:border-neutral-400 hover:bg-neutral-100 transition-colors"
            >
              <span>✦</span>
              <span>TR · Estudio Digital</span>
            </a>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </footer>
      </div>
    </LanguageProvider>
  );
}

export default App;
