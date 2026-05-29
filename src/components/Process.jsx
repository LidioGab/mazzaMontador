import React from 'react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Entre em contato',
      desc: 'Envie uma mensagem pelo WhatsApp ou redes sociais com o que precisa montar.',
    },
    {
      num: '02',
      title: 'Orçamento grátis',
      desc: 'Rafael envia uma proposta clara e sem surpresas, com prazo e valor fechados.',
    },
    {
      num: '03',
      title: 'Agendamento',
      desc: 'Escolha o melhor dia e horário. Pontualidade é compromisso.',
    },
    {
      num: '04',
      title: 'Pronto!',
      desc: 'Ambiente montado, limpo e organizado. Só aproveitar o resultado.',
    },
  ];

  return (
    <div id="processo" className="bg-brand-gray-100">
      <div className="max-w-[1100px] mx-auto py-20 md:py-[120px] px-6 md:px-12">
        <div className="reveal">
          <div className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-accent mb-5">
            Como funciona
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.03em] text-brand-white">
            Simples, <em className="italic text-brand-accent not-italic">rápido</em><br />
            e sem dor de cabeça
          </h2>
        </div>

        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-16">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-brand-black p-8 rounded-[20px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
            >
              <div>
                <div className="font-display text-[72px] md:text-[72px] text-brand-accent/10 leading-none mb-5 tracking-[-0.05em] select-none">
                  {step.num}
                </div>
                <h3 className="text-[17px] font-medium text-brand-white mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[13px] text-brand-gray-500 font-light leading-[1.7]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
