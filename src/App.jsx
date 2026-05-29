import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let index = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            setTimeout(() => {
              target.classList.add('visible');
            }, index * 80);
            index++;
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const observeElements = () => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        observer.observe(el);
      });
    };

    observeElements();

    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="font-body text-brand-white bg-brand-black min-h-screen selection:bg-brand-accent selection:text-brand-black">
      {/* Menu principal */}
      <Navbar />

      {/* Seções da Landing Page */}
      <main>
        <Hero />
        <Stats />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>

      {/* Rodapé */}
      <Footer />

      {/* Botão flutuante do WhatsApp — sempre acessível */}
      <FloatingWhatsApp />
    </div>
  );
}
