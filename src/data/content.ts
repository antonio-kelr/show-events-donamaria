export type Drink = {
  id: string;
  name: string;
  flavor: string;
  description: string;
  base: string;
  color: string; // tailwind gradient classes
  image: string;
};

export const drinks: Drink[] = [
  {
    id: 'maracuja',
    name: 'Maracujá Dona Maria',
    flavor: 'Doce & Cítrico',
    description: 'Vodka, polpa de maracujá natural, açúcar e gelo. Refrescante como uma tarde de domingo.',
    base: 'Vodka',
    color: 'from-gold-400 to-flame-500',
    image: 'https://images.pexels.com/photos/5668212/pexels-photo-5668212.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'caipirinha',
    name: 'Caipirinha Clássica',
    flavor: 'Ácido & Refrescante',
    description: 'Cachaça artesanal, limão taiti, açúcar e gelo. A raiz do Brasil em cada gole.',
    base: 'Cachaça',
    color: 'from-jade-400 to-gold-400',
    image: 'https://images.pexels.com/photos/13059626/pexels-photo-13059626.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'maria',
    name: 'Maria Flamejante',
    flavor: 'Doce & Picante',
    description: 'Cachaça artesanal, maracujá e um toque de pimenta biquinho.',
    base: 'Cachaça',
    color: 'from-flame-500 to-ember-600',
    image: 'https://images.pexels.com/photos/36366519/pexels-photo-36366519.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'sertao',
    name: 'Sertão Azul',
    flavor: 'Refrescante',
    description: 'Vodka, blue curaçao, limão taiti e água de coco.',
    base: 'Vodka',
    color: 'from-jade-400 to-blue-500',
    image: 'https://images.pexels.com/photos/35915466/pexels-photo-35915466.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'neon',
    name: 'Neon da Boate',
    flavor: 'Cítrico & Intenso',
    description: 'Gin, xarope de hibisco, limão siciliano e tônica premium.',
    base: 'Gin',
    color: 'from-purple-400 to-ember-500',
    image: 'https://images.pexels.com/photos/38774061/pexels-photo-38774061.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'thiago',
    name: "Thiago's Special",
    flavor: 'Amadeirado & Sofisticado',
    description: 'Whisky, mel, gengibre e bitters — assinatura do dono.',
    base: 'Whisky',
    color: 'from-gold-500 to-ember-600',
    image: 'https://images.pexels.com/photos/17383864/pexels-photo-17383864.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'tropical',
    name: 'Tropical Dona',
    flavor: 'Doce & Tropical',
    description: 'Rum branco, abacaxi, coco e leite condensado batido na hora.',
    base: 'Rum',
    color: 'from-jade-400 to-gold-400',
    image: 'https://images.pexels.com/photos/9872733/pexels-photo-9872733.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'passion',
    name: 'Maracujá Mousse',
    flavor: 'Doce & Suave',
    description: 'Passion fruit, rum leve, leite condensado e hortelã fresca.',
    base: 'Rum',
    color: 'from-gold-400 to-flame-400',
    image: 'https://images.pexels.com/photos/11009210/pexels-photo-11009210.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Petisco = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
};

export const petiscos: Petisco[] = [
  {
    id: 'pastel',
    name: 'Pasteis Variados',
    description: 'Pastéis fresquinhos de carne, queijo, frango e palmito. Fritos na hora.',
    image: 'https://images.pexels.com/photos/15010282/pexels-photo-15010282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'A partir de R$ 12',
  },
  {
    id: 'carne-sol',
    name: 'Carne de Sol Acebolada',
    description: 'Carne de sol macia acebolada, servida com farofa e manteiga de garrafa.',
    image: 'https://images.pexels.com/photos/8963375/pexels-photo-8963375.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'R$ 38',
  },
  {
    id: 'calabresa',
    name: 'Calabresa Acebolada',
    description: 'Calabresa fatiada acebolada, crocante e suculenta. O clássico da noite.',
    image: 'https://images.pexels.com/photos/18784886/pexels-photo-18784886.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'R$ 28',
  },
  {
    id: 'batatinha',
    name: 'Batatinha Frita',
    description: 'Batatinhas crocantes douradas, servidas com molho da casa.',
    image: 'https://images.pexels.com/photos/32421783/pexels-photo-32421783.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'R$ 22',
  },
  {
    id: 'queijo-panela',
    name: 'Queijo na Panela',
    description: 'Queijo derretido na panela, servido com pão e torresmo. Para dividir com a mesa.',
    image: 'https://images.pexels.com/photos/12664804/pexels-photo-12664804.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'R$ 35',
  },
  {
    id: 'carne-chapa',
    name: 'Carne na Chapa',
    description: 'Carne na chapa quente com cebola, pimentão e fritas. Serve duas pessoas.',
    image: 'https://images.pexels.com/photos/29030333/pexels-photo-29030333.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'R$ 45',
  },
  {
    id: 'banana-carne',
    name: 'Banana com Carne e Queijo',
    description: 'Banana frita com carne desfiada e queijo derretido. Surpreendente.',
    image: 'https://images.pexels.com/photos/35215476/pexels-photo-35215476.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'R$ 32',
  },
  {
    id: 'coxinha',
    name: 'Coxinha & Risoles',
    description: 'Porção de coxinhas e risoles de frango e camarão. Fritos na hora.',
    image: 'https://images.pexels.com/photos/33938859/pexels-photo-33938859.png?auto=compress&cs=tinysrgb&h=650&w=940',
    price: 'R$ 25',
  },
];

export type Evento = {
  day: string;
  dayOrder: number; // 0=Seg, 1=Ter, 2=Qua, 3=Qui, 4=Sex, 5=Sab
  title: string;
  type: string;
  attraction: string;
  time: string;
  tag: 'familia' | 'forro' | 'boate' | 'petisco';
};

export const eventos: Evento[] = [
  { day: 'SEG', dayOrder: 0, title: 'Almoço em Família', type: 'Almoço Especial', attraction: 'Comida caseira & ambiente acolhedor', time: '11h00 - 15h00', tag: 'familia' },
  { day: 'QUI', dayOrder: 3, title: 'Forró de Quinta', type: 'Música ao Vivo', attraction: 'Banda Nordeste Sonante', time: '20h00 - 00h00', tag: 'forro' },
  { day: 'SEX', dayOrder: 4, title: 'Sexta da Boate', type: 'DJ Set', attraction: 'DJ Lucas Falcão', time: '23h00 - 04h00', tag: 'boate' },
  { day: 'SAB', dayOrder: 5, title: 'Sábado Completo', type: 'Forró + Boate', attraction: 'Banda Raiz + DJ Bella Nunes', time: '19h00 - 04h00', tag: 'forro' },
  { day: 'SAB', dayOrder: 5, title: 'Petisco & Drink', type: 'Happy Hour', attraction: 'Promoção de petiscos e drinks', time: '18h00 - 21h00', tag: 'petisco' },
];

/** Returns the index of the event closest to today's day of week (Mon=0..Sat=5). */
export function proximoEventoIndex(): number {
  const hoje = (new Date().getDay() + 6) % 7; // JS: 0=Dom → convert to 0=Seg
  let melhor = 0;
  let menorDist = Infinity;
  eventos.forEach((ev, i) => {
    let dist = ev.dayOrder - hoje;
    if (dist < 0) dist += 6; // wrap around the week
    if (dist < menorDist) {
      menorDist = dist;
      melhor = i;
    }
  });
  return melhor;
}
