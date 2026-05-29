import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloqueia scroll do body quando o menu mobile está aberto
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Como funciona', href: '#processo' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <>
      {/* Barra de navegação */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-white/5 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'py-3 px-6 md:px-12'
            : 'py-5 px-6 md:px-12'
        }`}
        style={{ backgroundColor: 'rgba(10, 10, 10, 0.7)' }}
      >
        <a href="#" className="font-display text-xl tracking-tight text-brand-white relative z-[60] flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="currentColor" fillOpacity="0.1" />
            <path d="M19 19L5 5" stroke-width="1.8" />
            <path d="M16.5 3.5l4 4" stroke-width="1.8" />
          </svg>
          <span><span className="text-brand-accent">Rafael</span> Mazza</span>
        </a>

        {/* Navegação Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8 list-none">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-normal tracking-wide text-brand-gray-500 hover:text-brand-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Telefone visível no desktop */}
          <a
            href="tel:+5511912197126"
            className="flex items-center gap-2 text-sm text-brand-gray-500 hover:text-brand-white transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
            (11) 91219-7126
          </a>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/5511912197126?text=Ol%C3%A1%2C%20Rafael%21%20Vi%20seu%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20montagem."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 hover:bg-[#20bd5a] hover:scale-105"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
        </div>

        {/* Botão Hambúrguer Mobile */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col justify-center items-center gap-1.5 md:hidden w-10 h-10 relative z-40"
          aria-label="Abrir Menu"
        >
          <span className="block w-6 h-[2px] bg-brand-white" />
          <span className="block w-6 h-[2px] bg-brand-white" />
          <span className="block w-6 h-[2px] bg-brand-white" />
        </button>
      </nav>

      {/* Backdrop (Escurecimento do Fundo) */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-45 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Menu Lateral (Drawer) Mobile */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-[80vw] max-w-[320px] bg-[#0d0d0d] border-l border-white/5 shadow-[-20px_0_50px_rgba(0,0,0,0.8)] p-6 flex flex-col justify-between transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          {/* Cabeçalho do Menu com Botão Fechar */}
          <div className="flex items-center justify-between pb-5 border-b border-white/5 mb-8">
            <span className="font-display text-lg tracking-tight text-brand-white flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="currentColor" fillOpacity="0.1" />
                <path d="M19 19L5 5" stroke-width="1.8" />
                <path d="M16.5 3.5l4 4" stroke-width="1.8" />
              </svg>
              <span><span className="text-brand-accent">Rafael</span> Mazza</span>
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-brand-gray-100 hover:bg-brand-gray-200 text-brand-white transition-colors"
              aria-label="Fechar Menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Links de Navegação */}
          <ul className="flex flex-col gap-6 list-none pl-0">
            {navLinks.map((link, index) => (
              <li
                key={link.label}
                className={`transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}
                style={{ transitionDelay: mobileMenuOpen ? `${index * 50 + 100}ms` : '0ms' }}
              >
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-brand-white hover:text-brand-accent transition-colors duration-200 block py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Seção de Contatos no Rodapé do Menu */}
        <div className="flex flex-col gap-4 border-t border-white/5 pt-6 mt-8">
          <p className="text-[11px] uppercase tracking-wider text-brand-gray-500 font-bold mb-1">
            Fale Direto
          </p>
          <a
            href="https://wa.me/5511912197126?text=Ol%C3%A1%2C%20Rafael%21%20Vi%20seu%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20montagem."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-full font-medium text-base transition-all duration-200 hover:bg-[#20bd5a] hover:scale-[1.02] shadow-lg shadow-[#25D366]/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
          <a
            href="tel:+5511912197126"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 text-brand-white py-3 px-4 rounded-full font-medium text-base transition-all duration-200"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
            Ligar para Rafael
          </a>
        </div>
      </div>
    </>
  );
}
