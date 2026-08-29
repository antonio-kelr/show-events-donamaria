import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Music, Users, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ForroSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // 3D rotate-in for image
      gsap.from('.forro-img', {
        rotateY: 90,
        opacity: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      });

      // Text reveal
      gsap.from('.forro-text > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: { trigger: el, start: 'top 60%', toggleActions: 'play none none reverse' },
      });

      // Equalizer bars animate on enter
      gsap.utils.toArray<HTMLElement>('.eq-bar').forEach((bar) => {
        gsap.to(bar, {
          scaleY: Math.random() * 0.8 + 0.2,
          duration: 0.4 + Math.random() * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: Math.random(),
          transformOrigin: 'bottom',
          scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="forro"
      className="relative min-h-screen py-24 bg-gradient-to-b from-ink-900 to-ink-800 perspective-1000"
    >
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image with 3D rotate */}
        <div className="preserve-3d relative order-2 lg:order-1">
          <div className="forro-img relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.pexels.com/photos/9211745/pexels-photo-9211745.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200"
              alt="Forró ao vivo"
              className="w-full h-[500px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />

            {/* Equalizer overlay */}
            <div className="absolute bottom-6 left-6 flex items-end gap-1.5 h-12">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className="eq-bar w-1.5 rounded-full bg-gradient-to-t from-gold-600 to-gold-400"
                  style={{ height: '100%' }}
                />
              ))}
            </div>
            <span className="absolute top-6 right-6 rounded-full bg-ember-600/90 px-4 py-1.5 text-xs font-semibold text-white glass-blur">
              AO VIVO
            </span>
          </div>

          {/* Floating accent card */}
          <div className="absolute -bottom-6 -right-6 hidden md:block rounded-2xl bg-ink-700 border border-gold-500/20 p-5 shadow-xl">
            <p className="font-script text-2xl text-gold-500">Sertanejo & Forró</p>
            <p className="text-sm text-stone-400">Quinta a Domingo</p>
          </div>
        </div>

        {/* Text */}
        <div className="forro-text order-1 lg:order-2">
          <span className="font-display text-sm tracking-widest2 text-gold-500 uppercase">
            Na Entrada
          </span>
          <h2 className="font-display text-5xl md:text-7xl text-stone-100 mt-2 leading-tight">
            FORRÓ & MÚSICA<br />
            <span className="text-stroke-gold">AO VIVO</span>
          </h2>
          <p className="mt-6 text-lg text-stone-300 leading-relaxed">
            Logo na entrada, a família é recebida pelo som do forró e do sertanejo ao vivo.
            Um ambiente acolhedor, onde a tradição nordestina se encontra com a alegria da cidade.
          </p>

          <div className="mt-8 space-y-4">
            <Feature icon={Music} title="Bandas ao Vivo" desc="Sertanejo, forró e música popular brasileira todas as noites." />
            <Feature icon={Users} title="Ambiente Familiar" desc="Espaço na entrada pensado para toda a família, das crianças aos avós." />
            <Feature icon={Heart} title="Tradição da Cidade" desc="O lugar mais amado pela cidade, onde todo mundo se encontra." />
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ icon: Icon, title, desc }: { icon: typeof Music; title: string; desc: string }) {
  return (
    <div className="flex gap-4 items-start group">
      <div className="rounded-xl bg-gold-500/10 border border-gold-500/20 p-3 text-gold-500 group-hover:bg-gold-500/20 transition-colors">
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-medium text-stone-100">{title}</h3>
        <p className="text-sm text-stone-400">{desc}</p>
      </div>
    </div>
  );
}
