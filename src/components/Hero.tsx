import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, MapPin, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-script', { y: 60, opacity: 0, duration: 1.2 })
        .from('.hero-display', { y: 40, opacity: 0, duration: 1 }, '-=0.6')
        .from('.hero-sub', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-cta', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero-badge', { scale: 0, opacity: 0, duration: 0.5, stagger: 0.15 }, '-=0.3');

      gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-content', {
        yPercent: -20,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <div
        className="hero-bg absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/24181456/pexels-photo-24181456.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/60 to-ink-900" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/80 to-transparent" />

      {/* Floating ambient particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-gold-400/20"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `eq ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="hero-content relative z-10 text-center px-6 max-w-4xl">
        <div className="hero-badge inline-flex items-center gap-2 rounded-full bg-white/10 border border-gold-500/30 px-4 py-1.5 text-sm text-gold-400 mb-6">
          <Star size={14} fill="currentColor" /> A casa de festas mais amada da cidade
        </div>

        <p className="hero-script font-script text-5xl md:text-7xl text-gold-500 mb-2">
          Casa de Festas
        </p>
        <h1 className="hero-display font-display text-7xl md:text-9xl lg:text-[10rem] leading-none text-stone-100 tracking-wide2">
          DONA MARIA
        </h1>
        <p className="hero-sub mt-6 text-lg md:text-xl text-stone-300 max-w-2xl mx-auto">
          Forró ao vivo na entrada. Boate com DJs. A melhor carta de drinks de variados
          sabores e petiscos para acompanhar a noite. Um ambiente agradável, feito para
          toda a família.
        </p>

        <div className="hero-cta mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-r from-gold-500 to-ember-600 px-8 py-3 font-semibold text-ink-900 hover:scale-105 transition-transform shadow-lg shadow-gold-500/20"
          >
            Reservar Mesa
          </a>
          <a
            href="#forro"
            className="rounded-full border border-white/20 px-8 py-3 font-medium text-stone-200 hover:bg-white/10 transition-colors"
          >
            Conhecer a Casa
          </a>
        </div>

        <div className="hero-badge mt-10 flex items-center justify-center gap-2 text-sm text-stone-400">
          <MapPin size={16} className="text-gold-500" /> Aberto de Segunda a Sábado
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#forro"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-400 hover:text-gold-400 transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
