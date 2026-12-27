const PUBLIC_AGENTS = [
  { id: 'victor', displayName: 'Victor', environmentName: 'Command Sanctuary', status: 'Demo' },
  { id: 'yuvi', displayName: 'Yuvi', environmentName: 'Companion Realm', status: 'Demo' },
  { id: 'thalos', displayName: 'Thalos', environmentName: 'Intelligence Citadel', status: 'Demo' },
  { id: 'orion', displayName: 'Orion', environmentName: 'Financial Observatory', status: 'Preview' },
];

export default function handler(_req: unknown, res: { status: (c: number) => { json: (b: unknown) => void } }) {
  return res.status(200).json({
    ok: true,
    agents: PUBLIC_AGENTS,
    note: 'Public portfolio profiles only. Live owner-only systems are isolated.',
  });
}
