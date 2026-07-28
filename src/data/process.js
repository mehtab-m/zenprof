export const processSteps = [
  {
    n: '01',
    title: 'Map',
    body: 'We sit with the team for a day and write down every manual handoff. Most clients are surprised by the count.',
  },
  {
    n: '02',
    title: 'Design',
    body: 'You get the workflow diagram and the expected time saved before a line of code exists.',
  },
  {
    n: '03',
    title: 'Build',
    body: 'n8n graph, integrations, AI nodes, dashboard. Two-week cycles with something runnable at the end of each.',
  },
  {
    n: '04',
    title: 'Hand over',
    body: 'Documentation, error alerting, and a walkthrough. You own the workflows. We stay reachable, not required.',
  },
]

export const stackGroups = [
  { label: 'Automation', items: ['n8n', 'Webhooks', 'Cron', 'Queues', 'Zapier'] },
  { label: 'AI', items: ['OpenAI API', 'GPT models', 'Embeddings', 'Vector search'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'TypeScript'] },
  { label: 'Backend', items: ['Node.js', 'Python', 'FastAPI', 'REST', 'WebSockets'] },
  { label: 'Data', items: ['PostgreSQL', 'Google Sheets', 'Redis', 'Supabase'] },
  { label: 'Comms', items: ['Twilio', 'Slack', 'SMTP', 'Push'] },
  { label: 'Vision', items: ['OpenCV', 'face-recognition', 'YOLO'] },
  { label: 'Infra', items: ['Docker', 'Vercel', 'Nginx', 'GitHub Actions'] },
]

export const tickerItems = [
  'LEAD ROUTING',
  'SUPPORT TRIAGE',
  'SMS CAMPAIGNS',
  'FAILED PAYMENT RECOVERY',
  'ATTENDANCE SYNC',
  'ONBOARDING',
  'INVOICE CHASING',
  'REPORT DELIVERY',
  'INCIDENT ESCALATION',
  'CRM HYGIENE',
]

export const impactMetrics = [
  { value: 5, prefix: '', suffix: '', label: 'workflows in production' },
  { value: 40, prefix: '', suffix: 'k+', label: 'tasks automated per month' },
  { value: 6, prefix: '', suffix: '', label: 'integrated platforms' },
  { value: 2, prefix: '<', suffix: 'min', label: 'average incident escalation' },
]
