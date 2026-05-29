import React, { useState, useEffect, useRef } from 'react';

function AnimatedCounter({ target, suffix = '', duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          let startTime = null;

          const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // EaseOutCubic
            setCount(Math.floor(eased * target));

            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.disconnect();
      }
    };
  }, [target, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const statsList = [
    { target: 500, suffix: '+', label: 'Clientes atendidos' },
    { target: 8, suffix: '+', label: 'Anos de experiência' },
    { target: 100, suffix: '%', label: '% de satisfação' },
  ];

  return (
    <div className="reveal stats max-w-[900px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 py-10 md:py-[60px] px-6 md:px-12 border-y-0 md:border-y border-white/5 my-12">
      {statsList.map((stat, index) => (
        <div
          key={stat.label}
          className={`text-center py-2 px-5 ${
            index !== statsList.length - 1
              ? 'border-b md:border-b-0 md:border-r border-white/5 pb-8 md:pb-2'
              : ''
          }`}
        >
          <div className="font-display text-5xl md:text-[56px] text-brand-accent leading-none tracking-[-0.03em]">
            <AnimatedCounter target={stat.target} suffix={stat.suffix} />
          </div>
          <div className="text-[13px] text-brand-gray-500 mt-2.5 tracking-[0.04em]">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
