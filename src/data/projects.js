/**
 * @typedef {Object} Project
 * @property {string} slug
 * @property {string} node
 * @property {string} kind
 * @property {string} title
 * @property {string} subtitle
 * @property {string} summary
 * @property {string[]} detail
 * @property {string[]} highlights
 * @property {string[]} stack
 * @property {string} metric
 */

/** @type {Project[]} */
export const projects = [
  {
    slug: 'sms-automation',
    node: 'wf-01',
    kind: 'messaging',
    title: 'SMS Automation for Membership Platform',
    subtitle: 'Lifecycle messaging that runs without anyone remembering to send it',
    summary:
      'Members get renewal reminders, payment nudges and event alerts on time, every time — triggered by platform events instead of a person with a spreadsheet.',
    detail: [
      "The platform's own events drive the messaging. A membership approaching expiry, a failed charge, a new event announcement — each fires a webhook that resolves the right template, personalises it, and queues the send. Delivery receipts flow back into the member record, and opt-outs are honoured at the queue level so a member can never be messaged after unsubscribing.",
    ],
    highlights: [
      'Event-triggered sends — renewals, expiry, payment retries, event notices',
      'Templated messages with per-member personalisation and merge fields',
      'Scheduled and recurring campaigns with timezone-aware delivery windows',
      'Delivery, failure and opt-out tracking written back to the member record',
      'Retry logic on carrier failure, with escalation after repeated bounces',
    ],
    stack: ['Node.js', 'Twilio', 'Webhooks', 'PostgreSQL', 'Cron'],
    metric: 'event-triggered · opt-out safe · delivery receipts',
  },
  {
    slug: 'institute-management-system',
    node: 'wf-02',
    kind: 'platform',
    title: 'Institute Management System',
    subtitle: 'One system for admissions, attendance, fees and results',
    summary:
      'Replaces the stack of spreadsheets an institute runs on. Students, staff, classes, fees and results in one place, with the routine paperwork automated out.',
    detail: [
      'Built around the operational reality of a teaching institute rather than a generic CRM. Admissions produce a student record that flows straight into class rosters and fee schedules. Attendance is captured per session and rolls up into the reports administrators actually get asked for. Fee status drives automatic reminders, so collections stop depending on someone manually reviewing a ledger.',
    ],
    highlights: [
      'Student, staff, course and batch records with role-based access',
      'Session-level attendance capture with automated defaulter reports',
      'Fee schedules, invoicing, payment status and automated reminders',
      'Exam entry, grading and shareable result sheets',
      'Admin dashboard covering enrolment, collection and attendance at a glance',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'REST'],
    metric: 'admissions → attendance → fees → results',
  },
  {
    slug: 'sentrix-ai-security',
    node: 'wf-03',
    kind: 'vision',
    title: 'SentriX AI',
    subtitle: 'Security Platform — turns recorded footage into a queue of ranked incidents',
    summary:
      'Instead of watching hours of CCTV, teams get a ranked list of what actually happened, each entry timestamped and carrying its own visual evidence.',
    detail: [
      'SentriX processes recorded surveillance footage frame by frame, identifying objects, tracking movement and recognising security-relevant events with a confidence score attached to every detection. High-priority detections generate a formal incident automatically — timestamp, clip, confidence — and drop into a tracking pipeline where staff categorise, update and resolve them. Cameras and zones are configured centrally, so a server room and a public lobby can carry different rules. A built-in assistant answers plain questions about historical incidents, which is usually faster than searching a log.',
    ],
    highlights: [
      'Frame-by-frame analysis of uploaded footage with confidence-scored detections',
      'Automatic incident generation with timestamps and attached visual evidence',
      'Multi-camera management and per-zone security rules',
      'Attendance and personnel movement tracking from the same visual pipeline',
      'Conversational assistant over historical incident data',
      'Single dashboard for cameras, zones, incidents and access',
    ],
    stack: ['Python', 'OpenCV', 'face-recognition', 'React', 'PostgreSQL', 'FastAPI'],
    metric: '6 modules · confidence-scored · evidence attached',
  },
  {
    slug: 'twilio-communication-platform',
    node: 'wf-04',
    kind: 'comms',
    title: 'Twilio Communication Platform',
    subtitle: 'SMS, voice and WhatsApp behind one API surface',
    summary:
      'A single communication layer other products call into — routing, templates, delivery tracking and logs handled once instead of rebuilt per project.',
    detail: [
      "Applications shouldn't each carry their own messaging plumbing. This platform centralises it: one endpoint accepts a message intent, resolves the channel and template, sends via Twilio, and records the outcome. Inbound messages and voice events are routed back to the right consumer through webhooks. Because delivery data lives in one place, cost and failure reporting is a query rather than an export.",
    ],
    highlights: [
      'Unified send API across SMS, voice and WhatsApp',
      'Two-way messaging with inbound webhook routing',
      'Template management with variable substitution',
      'Delivery status, failure reasons and per-channel cost logging',
      'Rate limiting, queueing and retry handling',
      'Bulk sends with scheduling and per-recipient personalisation',
    ],
    stack: ['Twilio API', 'Node.js', 'Express', 'Webhooks', 'Redis', 'PostgreSQL'],
    metric: 'SMS · voice · WhatsApp · one endpoint',
  },
  {
    slug: 'flowbase-automation-suite',
    node: 'wf-05',
    kind: 'orchestration',
    title: 'Flowbase Automation Suite',
    subtitle: 'n8n Workflow Automation Hub — five AI workflows, no traditional backend',
    summary:
      'n8n *is* the backend. Webhooks in, AI decisions in the middle, Sheets and Slack out, and a React dashboard reading straight off the workflow APIs.',
    detail: [
      'Flowbase is the argument for event-driven automation made in full. Rather than a server with endpoints, n8n owns the entire lifecycle: it receives events through webhooks, processes them with the OpenAI API, calls third-party services, stores results in Google Sheets, notifies teams over Slack, and exposes the APIs the dashboard consumes. Five workflows cover five business domains — sales, support, finance, customer success and operations — and the dashboard gives one place to watch all of them run.',
    ],
    highlights: [
      'AI Lead Scoring — scores and categorises new leads as Hot, Warm or Cold, writes to Sheets, pings sales in Slack for immediate follow-up',
      'AI Support Ticket Triage — classifies each ticket by category and priority, drafts a professional reply, logs it, and alerts support for review',
      'AI Failed Payment Follow-up — reads the failure reason, writes a personalised recovery message, logs the payment, notifies finance',
      'Weekly Account Health Summary — scores accounts on usage, support activity, payment history and engagement, then flags risk with actionable insight for customer success',
      'AI Automation Error Monitoring — catches workflow failures, diagnoses root cause, assigns severity, logs the incident and escalates to ops in Slack',
    ],
    stack: [
      'n8n',
      'OpenAI API',
      'React',
      'Vite',
      'Tailwind CSS',
      'Google Sheets',
      'Slack',
      'Docker',
      'PostgreSQL',
      'Vercel',
    ],
    metric: '5 workflows · 5 domains · zero backend servers',
  },
]
