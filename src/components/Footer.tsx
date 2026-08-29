import { Heart, Instagram, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink-900 border-t border-white/10 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="font-script text-4xl text-gold-500">Dona Maria</p>
            <p className="mt-3 text-stone-400 max-w-xs">
              A casa de festas mais amada da cidade. Forró, boate, drinks e petiscos —
              um ambiente para toda a família.
            </p>
            <p className="mt-4 text-sm text-stone-500">
              Idealizada por <span className="text-gold-400 font-medium">Thiago</span>.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-lg tracking-wide text-stone-200 mb-4">NAVEGAÇÃO</h4>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#forro" className="hover:text-gold-400 transition-colors">Forró ao Vivo</a></li>
              <li><a href="#boate" className="hover:text-gold-400 transition-colors">Boate</a></li>
              <li><a href="#drinks" className="hover:text-gold-400 transition-colors">Carta de Drinks</a></li>
              <li><a href="#petiscos" className="hover:text-gold-400 transition-colors">Petiscos</a></li>
              <li><a href="#agenda" className="hover:text-gold-400 transition-colors">Programação</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-wide text-stone-200 mb-4">CONTATO</h4>
            <ul className="space-y-3 text-stone-400">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-gold-500" /> Av. Davi Alves Silva, 29, Buriticupu - MA, 65393-000
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-500" />  (98) 8738-0258
              </li>
              <li className="flex items-center gap-3">
                <Instagram size={18} className="text-gold-500" />                 <a href="https://www.instagram.com/donamariapetiscaria/"  target="_blank" rel="noopener noreferrer">donamariapetiscaria
                </a>


              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-500">© {new Date().getFullYear()} Casa de Festas Dona Maria. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5 text-sm text-stone-500">
            Feito com <Heart size={14} className="text-ember-500 fill-ember-500" /> para a cidade
          </p>
        </div>
      </div>
    </footer>
  );
}
