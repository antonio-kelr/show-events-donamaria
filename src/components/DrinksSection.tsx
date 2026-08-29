import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/hooks/useGsap';
import { drinks, type Drink } from '@/data/content';
import { Wine, X } from 'lucide-react';

/** A 3D cocktail glass that descends with the scroll and settles on the drinks section. */
export default function DrinksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const glassRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<Drink | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const glass = glassRef.current;
    if (!section || !glass) return;

    const ctx = gsap.context(() => {
      // Glass starts above the viewport and travels down into the section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'center center',
          scrub: 1.5,
        },
      });

      tl.fromTo(
        glass,
        { yPercent: -180, rotateX: 25, scale: 0.7, opacity: 0.3 },
        { yPercent: 0, rotateX: 0, scale: 1, opacity: 1, ease: 'power2.out' }
      );

      // Gentle float once it arrives
      gsap.to(glass, {
        y: '+=20',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        scrollTrigger: {
          trigger: section,
          start: 'center center',
          toggleActions: 'play none none reverse',
        },
      });

      // Reveal drink cards
      gsap.utils.toArray<HTMLElement>('.drink-card').forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          rotateY: 15,
          duration: 0.8,
          delay: i * 0.08,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="drinks"
      className="relative min-h-screen overflow-hidden bg-ink-900 py-24 perspective-2000"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <span className="font-display text-sm tracking-widest2 text-gold-500 uppercase">
            Carta de Drinks
          </span>
          <h2 className="font-display text-6xl md:text-8xl text-stroke-gold mt-2">
            DRINKS DE VÁRIOS SABORES
          </h2>
          <p className="mt-4 text-lg text-stone-300 max-w-2xl mx-auto">
            Do doce ao picante, do refrescante ao amadeirado — cada drink é uma experiência.
          </p>
        </div>

        {/* 3D Glass + Grid layout */}
        <div className="relative grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 items-start">
          {/* Floating glass column */}
          <div className="hidden lg:flex sticky top-32 justify-center">
            <div
              ref={glassRef}
              className="preserve-3d will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <CocktailGlass />
            </div>
          </div>

          {/* Drinks grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {drinks.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelected(d)}
                className="drink-card group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800 text-left transition-all duration-300 hover:border-gold-500/50 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-gold-500"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${d.color} opacity-30 mix-blend-overlay`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-medium text-gold-400 glass-blur">
                    {d.base}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl tracking-wide text-stone-100">{d.name}</h3>
                  <span className={`text-sm font-medium bg-gradient-to-r ${d.color} bg-clip-text text-transparent`}>
                    {d.flavor}
                  </span>
                  <p className="mt-2 text-sm text-stone-400 leading-relaxed">{d.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <DrinkModal drink={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

/* ---------- Cocktail Glass (CSS/SVG 3D) ---------- */
function CocktailGlass() {
  return (
    <div className="relative" style={{ width: 180, height: 280 }}>
      {/* Glow under glass */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-4 w-32 rounded-full bg-gold-500/30 blur-md" />
      <svg viewBox="0 0 180 280" className="h-full w-full drop-shadow-2xl">
        <defs>
          <linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#f97316" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#e11d48" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.25)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
        </defs>
        {/* Bowl */}
        <path d="M20 10 Q90 120 160 10 L160 10 Q90 60 20 10 Z" fill="url(#glass)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        {/* Liquid */}
        <path d="M30 18 Q90 100 150 18 Q90 50 30 18 Z" fill="url(#liquid)" opacity="0.85" />
        {/* Stem */}
        <rect x="87" y="120" width="6" height="120" fill="rgba(255,255,255,0.15)" />
        {/* Base */}
        <ellipse cx="90" cy="250" rx="40" ry="6" fill="rgba(255,255,255,0.12)" />
        {/* Cherry / garnish */}
        <circle cx="118" cy="8" r="6" fill="#e11d48" />
        <path d="M118 8 Q124 -4 130 -2" stroke="#10b981" strokeWidth="2" fill="none" />
        {/* Highlight */}
        <ellipse cx="55" cy="25" rx="10" ry="4" fill="rgba(255,255,255,0.15)" />
      </svg>
    </div>
  );
}

/* ---------- Modal ---------- */
type ModalProps = { drink: Drink; onClose: () => void };
function DrinkModal({ drink, onClose }: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/80 glass-blur p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full rounded-3xl border border-white/10 bg-ink-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full bg-ink-900/60 p-2 text-stone-300 hover:text-gold-400 transition-colors"
          aria-label="Fechar"
        >
          <X size={20} />
        </button>
        <div className="relative h-64">
          <img src={drink.image} alt={drink.name} className="h-full w-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-t ${drink.color} opacity-30 mix-blend-overlay`} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-700 to-transparent" />
        </div>
        <div className="p-6">
          <span className="flex items-center gap-2 text-gold-500 text-sm font-medium">
            <Wine size={16} /> {drink.base}
          </span>
          <h3 className="font-display text-4xl text-stone-100 mt-1">{drink.name}</h3>
          <span className={`text-lg font-medium bg-gradient-to-r ${drink.color} bg-clip-text text-transparent`}>
            {drink.flavor}
          </span>
          <p className="mt-3 text-stone-300 leading-relaxed">{drink.description}</p>
        </div>
      </div>
    </div>
  );
}


