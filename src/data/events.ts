import type { Event } from '@/types';

export const events: Event[] = [
  {
    id: 'e1', slug: 'mercato-antiquariato-vigevano', title: 'Mercato dell\'Antiquariato di Vigevano', date: '2025-05-04', time: '8:00 - 18:00',
    location: 'Piazza Ducale, Vigevano', territory: 'Vigevano', category: 'Mercatini',
    description: 'Ogni prima domenica del mese, Piazza Ducale e le vie circostanti ospitano il mercato dell\'antiquariato della Lomellina. Oltre 150 espositori con mobili, libri, ceramiche, gioielli e oggetti da collezione.',
    organizer: 'Associazione Antiquari Lomellini', imageUrl: 'https://placehold.co/800x400/d4a017/ffffff?text=Antiquariato+Vigevano',
  },
  {
    id: 'e2', slug: 'festa-patronale-san-siro', title: 'Festa Patronale di San Siro', date: '2025-06-09', time: '10:00 - 23:00',
    location: 'Duomo di Pavia e centro storico', territory: 'Pavia', category: 'Religiose',
    description: 'Celebrazioni religiose in onore di San Siro, patrono di Pavia. Processione dal Duomo al Ponte Coperto, concerto della Filarmonica Pavese e stand gastronomici in centro.',
    organizer: 'Parrocchia di San Siro', imageUrl: 'https://placehold.co/800x400/1e3a5f/ffffff?text=San+Siro+Pavia',
  },
  {
    id: 'e3', slug: 'wine-weekend-oltrepo', title: 'Wine Weekend in Oltrepò', date: '2025-05-17', time: '11:00 - 22:00',
    location: 'Varie cantine, Oltrepò Pavese', territory: 'Broni', category: 'Enogastronomia',
    description: 'Due giorni di degustazioni nelle cantine dell\'Oltrepò Pavese. Pinot Nero, Bonarda, Barbera e Metodo Classico accompagnati dai prodotti tipici del territorio. Passeggiata tra le vigne con guida sommelier.',
    organizer: 'Consorzio Vini Oltrepò Pavese', imageUrl: 'https://placehold.co/800x400/2d8544/ffffff?text=Wine+Weekend',
  },
  {
    id: 'e4', slug: 'concerto-teatro-fra', title: 'Stagione Concertistica al Teatro Fraschini', date: '2025-05-10', time: '21:00',
    location: 'Teatro Fraschini, Pavia', territory: 'Pavia', category: 'Musica',
    description: 'La Stagione Concertistica del Teatro Fraschini prosegue con un recital dell\'Orchestra Sinfonica di Milano. In programma: Verdi, Puccini e un\'esecuzione speciale del "Va, pensiero" dedicata al restauro del Ponte Coperto.',
    organizer: 'Fondazione Teatro Fraschini', imageUrl: 'https://placehold.co/800x400/152a45/ffffff?text=Teatro+Fraschini',
  },
  {
    id: 'e5', slug: 'sagra-rana-mortara', title: 'Sagra della Rana a Mortara', date: '2025-09-20', time: '11:00 - 23:30',
    location: 'Piazza del Municipio e vie adiacenti', territory: 'Mortara', category: 'Sagre',
    description: 'L\'evento gastronomico più atteso della Lomellina: tre giorni dedicati alla rana, piatto simbolo della tradizione mortarese. Menù fissi con risotto alle rane, fritto misto e specialità lomelline. Musica live e intrattenimento.',
    organizer: 'Pro Loco Mortara', imageUrl: 'https://placehold.co/800x400/d4a017/ffffff?text=Sagra+Rana',
  },
  {
    id: 'e6', slug: 'mostra-fotografica-brocletto', title: 'Pavia Sotterranea — Mostra Fotografica al Broletto', date: '2025-05-03', time: '10:00 - 19:00',
    location: 'Broletto di Pavia', territory: 'Pavia', category: 'Mostre',
    description: 'Le fotografie dei recenti scavi archeologici sotto il Broletto raccontano 2000 anni di storia urbana. Reperti romani, medievali e moderni in un percorso espositivo multimediale. Ingresso gratuito.',
    organizer: 'Musei Civici di Pavia', imageUrl: 'https://placehold.co/800x400/2c5282/ffffff?text=Pavia+Sotterranea',
  },
  {
    id: 'e7', slug: 'corsa-neri-voghera', title: 'Corsa dei Neri — Rievocazione Storica', date: '2025-06-15', time: '15:00 - 20:00',
    location: 'Centro storico di Voghera', territory: 'Voghera', category: 'Rievocazioni',
    description: 'Rievocazione storica medievale con sfilata in costume, sfida tra le contrade e torneo di tiro con l\'arco. Mercatini artigianali e stand di cibo medievale in Piazza Ducale.',
    organizer: 'Comune di Voghera', imageUrl: 'https://placehold.co/800x400/1e3a5f/ffffff?text=Corsa+dei+Neri',
  },
  {
    id: 'e8', slug: 'festival-bambini-stradella', title: 'Festival dei Bambini — Stradella Città del Gioco', date: '2025-05-24', time: '9:30 - 18:00',
    location: 'Parchi comunali di Stradella', territory: 'Stradella', category: 'Famiglia',
    description: 'Una giornata dedicata ai bambini con laboratori creativi, giochi all\'aria aperta, letture animate e spettacoli di burattini. Area genitori con incontri e consulenze. Ingresso gratuito.',
    organizer: 'Biblioteca Comunale di Stradella', imageUrl: 'https://placehold.co/800x400/3da55a/ffffff?text=Festival+Bambini',
  },
  {
    id: 'e9', slug: 'notte-bianca-pavia', title: 'Notte Bianca a Pavia — Estate 2025', date: '2025-06-21', time: '20:00 - 3:00',
    location: 'Centro storico di Pavia', territory: 'Pavia', category: 'Eventi speciali',
    description: 'La Notte Bianca estiva torna a illuminare le vie di Pavia con musica dal vivo, performance artistiche, negozi aperti fino a tardi e food truck. Live sul Ponte Coperto e in Piazza della Vittoria.',
    organizer: 'Comune di Pavia + Associazioni', imageUrl: 'https://placehold.co/800x400/d4a017/ffffff?text=Notte+Bianca',
  },
  {
    id: 'e10', slug: 'festa-mie-broni', title: 'Festa del Miele — Broni e i Sapori d\'Autunno', date: '2025-10-05', time: '9:00 - 19:00',
    location: 'Piazza Municipio, Broni', territory: 'Broni', category: 'Enogastronomia',
    description: 'Mercato dei mieli artigianali dell\'Oltrepò con apicoltori locali. Degustazioni, laboratori per bambini e presentazione del Miele Millefiori d\'Oltrepò. Concorso per il miglior miele della stagione.',
    organizer: 'Associazione Apicoltori Oltrepò', imageUrl: 'https://placehold.co/800x400/f0c040/ffffff?text=Festa+del+Miele',
  },
];