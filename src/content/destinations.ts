export type RealmId =
  | 'hub'
  | 'origin'
  | 'ai-realm'
  | 'workshop'
  | 'business-district'
  | 'creative-realm'
  | 'archives'
  | 'contact';

export interface DestinationDef {
  id: Exclude<RealmId, 'hub'>;
  name: string;
  shortDesc: string;
  purpose: string;
  color: string;
  symbol: string;
  angleRad: number; // Position around the central hub ring
  compactSectionId: string;
  tourOrder?: number;
}

export const DESTINATIONS: DestinationDef[] = [
  {
    id: 'origin',
    name: 'The Origin',
    shortDesc: 'Story, identity, education, skills, and philosophy.',
    purpose: 'Who Shlok Pandya is and the perspective behind MY WORLD.',
    color: '#f5b963',
    symbol: '◆',
    angleRad: 0,
    compactSectionId: 'about',
    tourOrder: 1,
  },
  {
    id: 'ai-realm',
    name: 'The AI Realm',
    shortDesc: 'Meet Victor, Yuvi, Thalos, and Orion in the intelligence chamber.',
    purpose: 'Explore four distinct AI systems with honest capability labels.',
    color: '#5ce1e6',
    symbol: '◈',
    angleRad: (Math.PI * 2) / 7,
    compactSectionId: 'ai-systems',
    tourOrder: 2,
  },
  {
    id: 'workshop',
    name: 'The Workshop',
    shortDesc: 'Apps, prototypes, websites, systems, and verified builds.',
    purpose: 'Inspect what is live, prototype, pre-production, or archived.',
    color: '#8aa4ff',
    symbol: '▣',
    angleRad: ((Math.PI * 2) / 7) * 2,
    compactSectionId: 'projects',
    tourOrder: 3,
  },
  {
    id: 'business-district',
    name: 'Business District',
    shortDesc: 'Operations, sales, client relations, recruitment, SEO & lead gen.',
    purpose: 'Business execution and digital solutions backed by real workflows.',
    color: '#7dd3a8',
    symbol: '◧',
    angleRad: ((Math.PI * 2) / 7) * 3,
    compactSectionId: 'business',
  },
  {
    id: 'creative-realm',
    name: 'Creative Realm',
    shortDesc: 'Dance, fashion, drama, and music.',
    purpose: 'The artistic and expressive dimension beyond engineering.',
    color: '#e698d4',
    symbol: '✦',
    angleRad: ((Math.PI * 2) / 7) * 4,
    compactSectionId: 'creative',
  },
  {
    id: 'archives',
    name: 'Archives / Hall of Records',
    shortDesc: 'CV, education, experience, milestones, and verified records.',
    purpose: 'Structured evidence and downloadable credentials.',
    color: '#cbd5e1',
    symbol: '▤',
    angleRad: ((Math.PI * 2) / 7) * 5,
    compactSectionId: 'cv',
  },
  {
    id: 'contact',
    name: 'Contact Gateway',
    shortDesc: 'Email, LinkedIn, GitHub, CV, and collaboration.',
    purpose: 'Fastest path to connect or collaborate.',
    color: '#fca5a5',
    symbol: '◎',
    angleRad: ((Math.PI * 2) / 7) * 6,
    compactSectionId: 'contact',
    tourOrder: 4,
  },
];

export const DESTINATION_MAP: Record<Exclude<RealmId, 'hub'>, DestinationDef> =
  DESTINATIONS.reduce((acc, d) => {
    acc[d.id] = d;
    return acc;
  }, {} as Record<Exclude<RealmId, 'hub'>, DestinationDef>);
