export interface Icon3D {
  id: string;
  name: string;
  category: 'social' | 'dev';
  color: string;      // brand hex (from Simple Icons)
  isFree: boolean;
  description: string;
}

export const ICONS: Icon3D[] = [
  // ── SOCIAL (10) ────────────────────────────────────────
  { id: 'x-twitter',  name: 'X',          category: 'social', color: '#000000', isFree: true,  description: 'Formerly Twitter' },
  { id: 'instagram',  name: 'Instagram',  category: 'social', color: '#FF0069', isFree: false, description: '2B+ monthly users' },
  { id: 'youtube',    name: 'YouTube',    category: 'social', color: '#FF0000', isFree: false, description: '2.7B monthly users' },
  { id: 'github',     name: 'GitHub',     category: 'social', color: '#181717', isFree: false, description: '100M+ developers' },
  { id: 'discord',    name: 'Discord',    category: 'social', color: '#5865F2', isFree: false, description: '500M+ users' },
  { id: 'tiktok',     name: 'TikTok',     category: 'social', color: '#000000', isFree: false, description: '1.5B monthly users' },
  { id: 'linkedin',   name: 'LinkedIn',   category: 'social', color: '#0A66C2', isFree: false, description: '950M+ professionals' },
  { id: 'reddit',     name: 'Reddit',     category: 'social', color: '#FF4500', isFree: false, description: '1.5B monthly users' },
  { id: 'whatsapp',   name: 'WhatsApp',   category: 'social', color: '#25D366', isFree: false, description: '2.7B monthly users' },
  { id: 'spotify',    name: 'Spotify',    category: 'social', color: '#1ED760', isFree: false, description: '600M+ users' },
  // ── DEV LANGUAGES (5) ──────────────────────────────────
  { id: 'javascript', name: 'JavaScript', category: 'dev',    color: '#F7DF1E', isFree: false, description: '#1 language' },
  { id: 'typescript', name: 'TypeScript', category: 'dev',    color: '#3178C6', isFree: false, description: 'JS with types' },
  { id: 'python',     name: 'Python',     category: 'dev',    color: '#3776AB', isFree: false, description: 'AI & data standard' },
  { id: 'rust',       name: 'Rust',       category: 'dev',    color: '#000000', isFree: false, description: 'Most loved language' },
  { id: 'go',         name: 'Go',         category: 'dev',    color: '#00ADD8', isFree: false, description: 'Cloud native king' },
  // ── DEV TOOLS (5) ──────────────────────────────────────
  { id: 'react',      name: 'React',      category: 'dev',    color: '#61DAFB', isFree: false, description: 'Most used UI lib' },
  { id: 'docker',     name: 'Docker',     category: 'dev',    color: '#2496ED', isFree: false, description: 'Container standard' },
  { id: 'nodejs',     name: 'Node.js',    category: 'dev',    color: '#5FA04E', isFree: false, description: 'JS server runtime' },
  { id: 'graphql',    name: 'GraphQL',    category: 'dev',    color: '#E10098', isFree: false, description: 'API query language' },
  { id: 'linux',      name: 'Linux',      category: 'dev',    color: '#FCC624', isFree: false, description: 'OS of the internet' },
];

export const FREE_ICON = ICONS.find((i) => i.isFree)!;
