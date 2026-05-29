import React from 'react';

export default function Services() {
  const services = [
    {
      id: 'general',
      title: 'Móveis em geral',
      desc: 'Montagem de armários, estantes, racks, camas, sofás e qualquer móvel, independente da marca ou modelo.',
    },
    {
      id: 'rooms',
      title: 'Ambientes completos',
      desc: 'Montagem integral de quartos, salas, cozinhas e escritórios. Planejamento do espaço incluso.',
    },
    {
      id: 'relocation',
      title: 'Desmontagem e mudança',
      desc: 'Desmontagem segura para mudanças e remontagem no novo endereço, com todo o cuidado necessário.',
    },
    {
      id: 'office',
      title: 'Empresas e escritórios',
      desc: 'Montagem para escritórios corporativos, galpões e espaços comerciais. Atendimento ágil e profissional.',
    },
  ];

  const renderServiceIcon = (id) => {
    switch (id) {
      case 'general':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent mb-6">
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="4" y1="15" x2="20" y2="15" />
            <circle cx="8" cy="10" r="1" fill="currentColor" />
            <circle cx="16" cy="10" r="1" fill="currentColor" />
            <line x1="8" y1="18" x2="10" y2="18" />
            <line x1="14" y1="18" x2="16" y2="18" />
          </svg>
        );
      case 'rooms':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent mb-6">
            <path d="M3 10V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
            <path d="M3 14H21M3 10v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6" />
            <path d="M7 18v2M17 18v2" />
            <rect x="5" y="10" width="6" height="4" rx="1" fill="currentColor" fillOpacity="0.1" />
            <rect x="13" y="10" width="6" height="4" rx="1" fill="currentColor" fillOpacity="0.1" />
          </svg>
        );
      case 'relocation':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent mb-6">
            <rect x="3" y="8" width="18" height="12" rx="2" />
            <path d="M3 12h18M12 8v12" />
            <path d="M7 4h10M12 4v4M12 4L9 7M12 4l3-3" />
          </svg>
        );
      case 'office':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent mb-6">
            <rect x="7" y="3" width="10" height="7" rx="2" />
            <path d="M5 14h14" strokeWidth="2.2" />
            <path d="M6 10v4M18 10v4" />
            <path d="M12 14v4M8 21h8M12 18v3" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="servicos" className="py-20 md:py-[120px] px-6 md:px-12 max-w-[1100px] mx-auto">
      <div className="reveal mb-16">
        <div className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-accent mb-5">
          Serviços
        </div>
        <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.03em] mb-4 text-brand-white">
          Tudo o que<br />
          <em className="italic text-brand-accent not-italic">você precisa</em>
        </h2>
        <p className="text-[17px] text-brand-gray-500 font-light max-w-[480px] leading-[1.7]">
          Soluções completas de montagem para sua casa, escritório ou empresa.
        </p>
      </div>

      <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {services.map((service) => (
          <div
            key={service.title}
            className="group bg-brand-gray-100 py-12 px-10 relative overflow-hidden transition-all duration-300 hover:bg-[#1e1e1e] rounded-[20px] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
          >
            {/* Gradiente de Brilho no Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10">
              {renderServiceIcon(service.id)}
              <h3 className="font-display text-2xl tracking-[-0.02em] mb-3 text-brand-white">
                {service.title}
              </h3>
              <p className="text-sm text-brand-gray-500 font-light leading-[1.7]">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
