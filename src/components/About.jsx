import React from 'react';

export default function About() {
  const qualities = [
    'Ferramentas profissionais e técnicas avançadas',
    'Atendimento em toda a Grande São Paulo',
    'Garantia nos serviços realizados',
    'Mais de 500 clientes satisfeitos',
    'Trabalha com todas as marcas: IKEA, Tok&Stok, Leroy, e outras',
  ];

  return (
    <section id="sobre" className="py-20 md:py-[120px] px-6 md:px-12 max-w-[1100px] mx-auto">
      <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
        {/* Visual Card */}
        <div className="min-h-[360px] md:min-h-0 md:aspect-[4/5] bg-brand-gray-100 rounded-[20px] relative overflow-hidden flex flex-col items-center justify-center gap-4 pb-20">
          {/* Gradiente decorativo */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/12 to-transparent pointer-events-none" />

          {/* Logo grande decorativo */}
          <div className="relative z-10 text-brand-accent opacity-90 mb-2">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="currentColor" fillOpacity="0.08" />
              <path d="M19 19L5 5" stroke-width="1.8" />
              <path d="M16.5 3.5l4 4" stroke-width="1.8" />
            </svg>
          </div>

          {/* Nome */}
          <div className="font-display text-2xl md:text-3xl text-brand-white tracking-[-0.02em] relative z-10 flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="currentColor" fillOpacity="0.1" />
              <path d="M19 19L5 5" stroke-width="1.8" />
              <path d="M16.5 3.5l4 4" stroke-width="1.8" />
            </svg>
            <span>Rafael Mazza</span>
          </div>

          {/* Badge de certificação — posicionado no fundo com espaço seguro */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-brand-accent/15 border border-brand-accent/30 rounded-full px-5 py-2 text-xs text-brand-accent font-medium tracking-[0.06em] whitespace-nowrap select-none z-10">
            ✦ Montador Certificado
          </div>
        </div>

        {/* Informações de Texto */}
        <div>
          <div className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-accent mb-5">
            Sobre Rafael
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.03em] mb-4 text-brand-white">
            Experiência que<br />
            <em className="italic text-brand-accent not-italic">faz diferença</em>
          </h2>
          <p className="text-[17px] text-brand-gray-500 font-light leading-[1.7] mb-8">
            Com mais de 8 anos no mercado, Rafael Mazza é referência em montagem de móveis em São Paulo. Comprometido com a qualidade, pontualidade e satisfação total do cliente.
          </p>
          <ul className="space-y-3.5 list-none">
            {qualities.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-sm md:text-base text-brand-gray-500 font-light">
                <span className="text-[10px] text-brand-accent mt-1.5 flex-shrink-0 select-none">✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
