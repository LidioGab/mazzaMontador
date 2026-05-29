import React from 'react';

export default function Contact() {
  const contacts = [
    {
      name: 'WhatsApp',
      handle: 'Resposta rápida',
      href: 'https://wa.me/5511912197126?text=Ol%C3%A1%2C%20Rafael%21%20Vi%20seu%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20montagem.',
      target: '_blank',
      iconClass: 'bg-[#25D366]/12',
      svg: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      handle: '@rafaelmazza.montador',
      href: 'https://instagram.com/rafaelmazza.montador',
      target: '_blank',
      iconClass: 'bg-[#e1306c]/12',
      svg: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="url(#ig-grad)">
          <defs>
            <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#f09433' }} />
              <stop offset="25%" style={{ stopColor: '#e6683c' }} />
              <stop offset="50%" style={{ stopColor: '#dc2743' }} />
              <stop offset="75%" style={{ stopColor: '#cc2366' }} />
              <stop offset="100%" style={{ stopColor: '#bc1888' }} />
            </linearGradient>
          </defs>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      handle: 'Rafael Mazza Montador',
      href: 'https://facebook.com/rafaelmazzamontador',
      target: '_blank',
      iconClass: 'bg-[#4267B2]/12',
      svg: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#4267B2">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'Telefone',
      handle: '(11) 91219-7126',
      href: 'tel:+5511912197126',
      iconClass: 'bg-[#64b4ff]/12',
      svg: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#64b4ff">
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
        </svg>
      ),
    },
    {
      name: 'E-mail',
      handle: 'contato@rafaelmazza.com.br',
      href: 'mailto:contato@rafaelmazza.com.br',
      iconClass: 'bg-[#c8a96e]/12',
      svg: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#c8a96e">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
    },
  ];

  return (
    <div id="contato" className="bg-brand-gray-100">
      <div className="max-w-[1100px] mx-auto py-20 md:py-[120px] px-6 md:px-12 text-center">
        <div className="reveal">
          <div className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-accent mb-5">
            Contato
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.03em] text-brand-white">
            Vamos <em className="italic text-brand-accent not-italic">conversar?</em>
          </h2>
          <p className="text-[17px] text-brand-gray-500 font-light max-w-[440px] mx-auto mt-4 leading-[1.7]">
            Escolha o canal que preferir. Resposta rápida e orçamento sem compromisso.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-16">
          {contacts.map((contact) => (
            <a
              key={contact.name}
              href={contact.href}
              target={contact.target}
              rel={contact.target ? "noopener noreferrer" : undefined}
              className="bg-brand-black border border-white/5 rounded-[20px] p-8 flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-accent/25 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] group"
            >
              <div className={`w-[60px] h-[60px] rounded-2xl flex items-center justify-center ${contact.iconClass} transition-transform duration-300 group-hover:scale-110`}>
                {contact.svg}
              </div>
              <div className="text-[15px] font-medium text-brand-white mt-2">
                {contact.name}
              </div>
              <div className="text-[11px] md:text-[12px] text-brand-gray-500 font-light break-all line-clamp-1 group-hover:text-brand-white transition-colors duration-200">
                {contact.handle}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
