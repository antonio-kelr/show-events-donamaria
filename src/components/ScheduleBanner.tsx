import { eventos, proximoEventoIndex } from '@/data/content';
import { Calendar, Clock, Music2, Disc3, UtensilsCrossed, Utensils, Sparkles } from 'lucide-react';

const tagConfig = {
  familia: { icon: Utensils, label: 'Família', color: 'from-jade-400 to-gold-500', ring: 'border-jade-400/30' },
  forro: { icon: Music2, label: 'Forró', color: 'from-gold-500 to-flame-600', ring: 'border-gold-500/30' },
  boate: { icon: Disc3, label: 'Boate', color: 'from-ember-500 to-flame-600', ring: 'border-ember-500/30' },
  petisco: { icon: UtensilsCrossed, label: 'Petisco', color: 'from-jade-400 to-gold-500', ring: 'border-jade-400/30' },
} as const;

export default function ScheduleBanner() {
  const destaqueIdx = proximoEventoIndex();

  return (
    <section id="agenda" className="relative py-24 bg-ink-900 overflow-hidden">
      {/* Marquee ticker */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden border-y border-white/10 bg-ink-800 py-3">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mx-8 font-display text-lg tracking-widest2 text-gold-500/60">
              SHOWS MARCADOS • DJs AOS FINAIS DE SEMANA • FORRÓ AO VIVO • DRINKS DE VÁRIOS SABORES • PETISCOS A TODA HORA •
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-20">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 font-display text-sm tracking-widest2 text-gold-500 uppercase">
            <Calendar size={16} /> Programação da Semana
          </span>
          <h2 className="font-display text-5xl md:text-7xl text-stone-100 mt-2">
            SHOWS <span className="text-stroke-gold">MARCADOS</span>
          </h2>
          <p className="mt-4 text-lg text-stone-400 max-w-2xl mx-auto">
            Chega, senta e aproveita. Segunda é almoço em família, de quinta em diante é
            que a noite pega fogo.
          </p>
        </div>

        {/* Event cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventos.map((item, i) => {
            const cfg = tagConfig[item.tag];
            const isDestaque = i === destaqueIdx;
            return (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:scale-[1.03] ${
                  isDestaque
                    ? 'border-gold-500/60 bg-ink-700 ring-2 ring-gold-500/40 shadow-xl shadow-gold-500/10 scale-[1.02]'
                    : `${cfg.ring} bg-ink-800 hover:bg-ink-700`
                }`}
              >
                {/* Destaque badge */}
                {isDestaque && (
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-500 to-ember-600 px-3 py-1 text-xs font-bold text-ink-900 shadow-lg">
                    <Sparkles size={12} /> PRÓXIMO
                  </div>
                )}

                <div className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${cfg.color} opacity-10 group-hover:opacity-20 transition-opacity blur-xl`} />

                <div className="relative flex items-start justify-between mt-6">
                  <span className={`rounded-lg bg-gradient-to-r ${cfg.color} px-3 py-1 text-xs font-bold text-ink-900`}>
                    {item.day}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-stone-400">
                    <cfg.icon size={14} /> {cfg.label}
                  </span>
                </div>

                <h3 className={`relative mt-4 font-display text-2xl tracking-wide ${isDestaque ? 'text-gold-400' : 'text-stone-100'}`}>
                  {item.title}
                </h3>
                <p className="relative text-sm text-stone-400">{item.type}</p>

                <div className="relative mt-4 flex items-center gap-2 text-stone-300">
                  <Disc3 size={16} className="text-gold-500" />
                  <span className="text-sm font-medium">{item.attraction}</span>
                </div>
                <div className="relative mt-2 flex items-center gap-2 text-stone-400">
                  <Clock size={16} />
                  <span className="text-sm">{item.time}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-gold-500 via-flame-500 to-ember-600 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-ink-900/20" />
          <div className="relative">
            <h3 className="font-display text-4xl md:text-5xl text-ink-900 tracking-wide">
              RESERVE SUA MESA
            </h3>
            <p className="mt-2 text-ink-900/80 font-medium">
              Shows marcados, DJs aos finais de semana, drinks e petiscos a toda hora.
              Garanta seu lugar.
            </p>
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-ink-900 px-8 py-3 font-semibold text-gold-400 hover:bg-ink-800 transition-colors"
            >
              Reservar Mesa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
