import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Disc3, Moon, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function BoateSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from('.boate-img', {
        xPercent: 30,
        rotateY: -25,
        opacity: 0,
        duration: 1.2,
        transformOrigin: 'right center',
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      });

      gsap.from('.boate-text > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: { trigger: el, start: 'top 60%', toggleActions: 'play none none reverse' },
      });

      gsap.to('.boate-light', {
        opacity: 0.6,
        scale: 1.3,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="boate"
      className="relative min-h-screen py-24 bg-gradient-to-b from-ink-800 via-ink-900 to-ink-800 perspective-1000 overflow-hidden"
    >
      {/* Pulsing neon light */}
      <div className="boate-light pointer-events-none absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-ember-500/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div className="boate-text">
          <span className="font-display text-sm tracking-widest2 text-ember-400 uppercase">
            A Boate
          </span>
          <h2 className="font-display text-5xl md:text-7xl text-stone-100 mt-2 leading-tight">
            A BOATE<br />
            <span className="text-stroke-gold">DONA MARIA</span>
          </h2>
          <p className="mt-6 text-lg text-stone-300 leading-relaxed">
            A energia sobe quando a noite avança. Boate com DJs convidados aos finais de semana,
            luzes, som de qualidade e a melhor pista para quem gosta de um pouco mais de diversão.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Stat icon={Flame} label="Pista" value="Energia Total" />
            <Stat icon={Disc3} label="Finais de Semana" value="DJs Convidados" />
            <Stat icon={Moon} label="23h - 04h" value="Madrugada" />
          </div>

          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-ember-500 to-flame-600 px-8 py-3 font-semibold text-white hover:scale-105 transition-transform shadow-lg shadow-ember-500/20"
          >
            Reservar Mesa
          </a>
        </div>

        {/* Image */}
        <div className="preserve-3d relative">
          <div className="boate-img relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.pexels.com/photos/5192307/pexels-photo-5192307.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200"
              alt="Boate com DJ"
              className="w-full h-[500px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-ember-600/10 to-transparent mix-blend-overlay" />

            {/* DJ badge */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-ink-900/80 glass-blur px-4 py-3 border border-white/10">
              <Disc3 className="text-ember-400 animate-spin" size={28} style={{ animationDuration: '3s' }} />
              <div>
                <p className="font-display text-lg text-stone-100">DJ SET</p>
                <p className="text-xs text-stone-400">Sexta & Sábado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Flame; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-700/50 p-4 text-center">
      <Icon className="mx-auto text-ember-400 mb-2" size={24} />
      <p className="text-xs text-stone-400">{label}</p>
      <p className="font-display text-lg text-stone-100 tracking-wide">{value}</p>
    </div>
  );
}
