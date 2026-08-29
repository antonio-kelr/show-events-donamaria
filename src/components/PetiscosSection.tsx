import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { petiscos } from '@/data/content';
import { UtensilsCrossed, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PetiscosSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from('.petisco-heading > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      });

      // Cards slide in with 3D stagger
      gsap.utils.toArray<HTMLElement>('.petisco-card').forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          rotateY: 20,
          duration: 0.7,
          delay: (i % 4) * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="petiscos"
      className="relative min-h-screen py-24 bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900 perspective-1000 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-flame-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="petisco-heading text-center mb-16">
          <span className="font-display text-sm tracking-widest2 text-flame-400 uppercase">
            Petiscos
          </span>
          <h2 className="font-display text-5xl md:text-7xl text-stone-100 mt-2 leading-tight">
            COMIDA PARA<br />
            <span className="text-stroke-gold">ACOMPANHAR</span>
          </h2>
          <p className="mt-4 text-lg text-stone-300 max-w-2xl mx-auto">
            O melhor da noite em petiscos para acompanhar seus drinks e sua mesa.
            Pastéis, carne de sol, calabresa, queijo na panela e muito mais.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {petiscos.map((p) => (
            <div
              key={p.id}
              className="petisco-card group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-700 transition-all duration-300 hover:border-flame-500/50 hover:scale-[1.03]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-700 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-bold text-flame-400 glass-blur">
                  {p.price}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-xl tracking-wide text-stone-100">{p.name}</h3>
                <p className="mt-1.5 text-sm text-stone-400 leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-stone-400">
          <span className="flex items-center gap-2 text-sm">
            <UtensilsCrossed size={18} className="text-flame-400" /> Petiscos servidos a toda hora
          </span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-stone-600" />
          <span className="flex items-center gap-2 text-sm">
            <Clock size={18} className="text-flame-400" /> Peça no balcão ou com o garçom
          </span>
        </div>
      </div>
    </section>
  );
}
