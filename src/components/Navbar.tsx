import { useEffect, useState } from 'react';
import { Music2, Wine, Building2, UtensilsCrossed, Menu, X } from 'lucide-react';

const links = [
  { href: '#forro', label: 'Forró', icon: Music2 },
  { href: '#boate', label: 'Boate', icon: Building2 },
  { href: '#drinks', label: 'Drinks', icon: Wine },
  { href: '#petiscos', label: 'Petiscos', icon: UtensilsCrossed },
  { href: '#agenda', label: 'Programação', icon: Menu },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink-900/90 glass-blur py-3 shadow-lg shadow-black/50' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="font-script text-3xl text-gold-500 leading-none">Dona Maria</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group flex items-center gap-2 text-sm font-medium tracking-wide text-stone-300 hover:text-gold-400 transition-colors"
            >
              <l.icon size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-r from-gold-500 to-ember-600 px-5 py-2 text-sm font-semibold text-ink-900 hover:scale-105 transition-transform"
          >
            Reservar
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-stone-200"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-ink-900/95 glass-blur border-t border-white/10">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 text-stone-300 hover:text-gold-400 transition-colors"
              >
                <l.icon size={18} /> {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
