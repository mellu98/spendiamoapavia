import type { Business } from '@/types';

export const businesses: Business[] = [
  {
    id: 'b1', slug: 'trattoria-del-ponte', name: 'Trattoria del Ponte', category: 'Ristorante', location: 'Corso Cavour 15', territory: 'Pavia',
    description: 'Cucina pavese tradizionale nel cuore del centro storico. Specialità: risotto alla certosina, saltimbocca alla pavese e tagliere di salumi dell\'Oltrepò. Ambiente rustico e accogliente a due passi dal Ponte Coperto.',
    imageUrl: 'https://placehold.co/800x500/1e3a5f/ffffff?text=Trattoria+del+Ponte', gallery: ['https://placehold.co/400x300/2c5282/ffffff?text=Sala', 'https://placehold.co/400x300/2c5282/ffffff?text=Cucina', 'https://placehold.co/400x300/2c5282/ffffff?text=Terrazza'],
    services: ['Prenotazione', 'Menu degustazione', 'Celiaci', 'Terrazza esterna'], hours: { 'Lun': 'Chiuso', 'Mar-Ven': '12-14:30 / 19-22:30', 'Sab-Dom': '12-15 / 19-23' },
    phone: '0382 123456', website: 'trattoriadelponte.it', isPremium: true,
  },
  {
    id: 'b2', slug: 'farmacia-san-michele', name: 'Farmacia San Michele', category: 'Farmacia', location: 'Piazza della Repubblica 8', territory: 'Pavia',
    description: 'Farmacia storica di Pavia con servizio di omeopatia, nutrizione e preparazioni galeniche. Turni notturni e weekend garantiti.',
    imageUrl: 'https://placehold.co/800x500/2d8544/ffffff?text=Farmacia+San+Michele', services: ['Galenico', 'Omeopatia', 'Nutrizione', 'Turni notturni'],
    phone: '0382 234567', isPremium: false,
  },
  {
    id: 'b3', slug: 'studio-legale-rossi', name: 'Studio Legale Rossi & Associati', category: 'Professionista', location: 'Via Cardano 22', territory: 'Pavia',
    description: 'Studio legale con oltre 30 anni di esperienza in diritto civile, commerciale e immobiliare. Consulenza per imprese e privati.',
    imageUrl: 'https://placehold.co/800x500/152a45/ffffff?text=Studio+Legale+Rossi', services: ['Diritto civile', 'Diritto commerciale', 'Immobiliare', 'Mediazione'],
    phone: '0382 345678', website: 'studiorossi.it', isPremium: true,
  },
  {
    id: 'b4', slug: 'pasticceria-cremonesi', name: 'Pasticceria Cremonesi', category: 'Pasticceria', location: 'Corso Mazzini 42', territory: 'Vigevano',
    description: 'Pasticceria artigianale dal 1952. Famosa per la Torta Paradiso originale e i dolci della tradizione lomellina. Laboratori a vista.',
    imageUrl: 'https://placehold.co/800x500/d4a017/ffffff?text=Pasticceria+Cremonesi', gallery: ['https://placehold.co/400x300/f0c040/ffffff?text=Vetrina', 'https://placehold.co/400x300/f0c040/ffffff?text=Laboratorio'],
    services: ['Commesse', 'Matrimoni', 'Consegna a domicilio'], hours: { 'Lun': 'Chiuso', 'Mar-Sab': '7-19:30', 'Dom': '7-13' },
    phone: '0381 456789', website: 'cremonesi1952.it', isPremium: true,
  },
  {
    id: 'b5', slug: 'enoteca-oltrepo', name: 'Enoteca Oltrepò', category: 'Enoteca', location: 'Via Roma 10', territory: 'Broni',
    description: 'Selezione curata di vini dell\'Oltrepò Pavese: Bonarda, Barbera, Pinot Nero e Metodo Classico. Degustazioni ogni venerdì.',
    imageUrl: 'https://placehold.co/800x500/2d8544/ffffff?text=Enoteca+Oltrepo', services: ['Degustazioni', 'Spedizioni', 'Eventi'], hours: { 'Lun': '15-19:30', 'Mar-Sab': '9:30-13 / 15-19:30', 'Dom': '9:30-12:30' },
    phone: '0385 567890', isPremium: false,
  },
  {
    id: 'b6', slug: 'idraulica-vogherese', name: 'Idraulica Vogherese di Bianchi', category: 'Artigiano', location: 'Via Emilia 55', territory: 'Voghera',
    description: 'Impianti idraulici e termoidraulici per privati e aziende. Interventi urgenti h24. Installazione pannelli solari e pompe di calore.',
    imageUrl: 'https://placehold.co/800x500/1e3a5f/ffffff?text=Idraulica+Vogherese', services: ['Urgenze h24', 'Pannelli solari', 'Pompe di calore', 'Manutenzione'],
    phone: '0383 678901', isPremium: false,
  },
  {
    id: 'b7', slug: 'hotel-ducato', name: 'Hotel Ducato', category: 'Hotel', location: 'Piazza Ducale 1', territory: 'Vigevano',
    description: 'Hotel 4 stelle affacciato su Piazza Ducale, una delle più belle piazze rinascimentali d\'Italia. 24 camere, ristorante interno e sala conferenze.',
    imageUrl: 'https://placehold.co/800x500/152a45/ffffff?text=Hotel+Ducato', gallery: ['https://placehold.co/400x300/2c5282/ffffff?text=Lobby', 'https://placehold.co/400x300/2c5282/ffffff?text=Camera', 'https://placehold.co/400x300/2c5282/ffffff?text=Ristorante'],
    services: ['Ristorante', 'WiFi', 'Parking', 'Sala meeting', 'Pet friendly'], hours: { 'Sempre': 'Aperto 24h' },
    phone: '0381 789012', website: 'hotelducatovigevano.it', isPremium: true,
  },
  {
    id: 'b8', slug: 'falegnameria-lomellina', name: 'Falegnameria Lomellina', category: 'Artigiano', location: 'Via Milano 30', territory: 'Mortara',
    description: 'Mobili su misura in legno massello. Restauro di mobili antichi e complementi d\'arredo personalizzati. Laboratorio visitabile.',
    imageUrl: 'https://placehold.co/800x500/d4a017/ffffff?text=Falegnameria+Lomellina', services: ['Su misura', 'Restauro', 'Consegna', 'Preventivi gratuiti'], hours: { 'Lun-Ven': '8-12 / 14-18', 'Sab': 'Solo su appuntamento' },
    phone: '0384 890123', isPremium: false,
  },
  {
    id: 'b9', slug: 'agriturismo-la-risaia', name: 'Agriturismo La Risaia', category: 'Agriturismo', location: 'Strada Provinciale 12, Km 5', territory: 'Mortara',
    description: 'Nel cuore delle risaie lomelline, cucina a Km0 con prodotti dell\'azienda. Camere immerse nel verde. Esperienze didattiche per famiglie.',
    imageUrl: 'https://placehold.co/800x500/3da55a/ffffff?text=Agriturismo+La+Risaia', services: ['Ristorante', 'Camere', 'Didattica', 'Eventi', 'Piscina'], hours: { 'Sempre': 'Aperto tutto l\'anno' },
    phone: '0384 901234', website: 'larisaia.it', isPremium: true,
  },
  {
    id: 'b10', slug: 'centrale-auto-stradella', name: 'Centrale Auto Stradella', category: 'Concessionaria', location: 'Via Milano 100', territory: 'Stradella',
    description: 'Concessionaria multimarca new e km0. Assistenza e ricambi originali. Finanziamenti personalizzati.',
    imageUrl: 'https://placehold.co/800x500/1e3a5f/ffffff?text=Centrale+Auto', services: ['Km0', 'Assistenza', 'Ricambi', 'Finanziamenti'], hours: { 'Lun-Ven': '9-12:30 / 14:30-19', 'Sab': '9-12:30' },
    phone: '0385 012345', isPremium: false,
  },
];