export const caseStudy = {
  hero: {
    title: 'ConvoHub',
    tagline: 'A student-first communication hub that unifies announcements, cohort chats, DMs, and safe feedback — all in one trusted space.',
    cta: 'View Prototype',
    ctaUrl: '#features',
  },
  background: {
    summary:
      'Modern cohorts coordinate on WhatsApp/Telegram where messages get buried, profiles are unverified, and privacy is uncertain. Important notices are missed, and there’s no official channel to raise concerns. Accredian asked: what if communication lived in a focused, student-only space with verified identities, clear notice delivery, and a respectful culture by design? ConvoHub explores that answer.',
    problems: [
      'Academic conversations compete with memes and spam in generic apps; signal is low and context is lost.',
      'Students mute noisy groups; announcements fail to reach when it matters, causing missed deadlines.',
      'No verified identity — impersonation risk, reduced trust, and accountability gaps.',
      'Sensitive issues lack a safe reporting path; fear of judgment discourages honest feedback.',
      'Admins lack visibility: which notices were read, where confusion persists, and which cohorts need attention.',
    ],
  },
  goals: [
    { title: 'Single source of truth', desc: 'Centralize announcements, chats, DMs, and feedback so students don’t context-switch.' },
    { title: 'Notice delivery you can trust', desc: 'Ensure time‑critical updates are seen with read tracking and gentle reminders.' },
    { title: 'Verified identities', desc: 'Create a safer space with real profiles tied to cohorts and academic context.' },
    { title: 'Healthy discourse', desc: 'Guide community norms through default privacy, mod tooling, and gentle nudges.' },
    { title: 'Measurable impact', desc: 'Target >90% notice read‑within‑24h, 60% drop in WhatsApp reliance, higher student satisfaction.' },
  ],
  hypothesis: [
    'If conversations move into a verified, student‑first space with clear channels (notices, cohort, DMs, feedback), trust will increase and noise will drop.',
    'If admins can see delivery/reads and clarify confusion quickly, deadlines will be met more reliably.',
    'If feedback can be shared with optional anonymity, issues surface earlier and get resolved faster.',
  ],
  features: [
    { title: 'Notice Board', desc: 'Priority announcements with read receipts and gentle reminders to reduce missed deadlines.', icon: 'sparkles' },
    { title: 'Cohort Chat', desc: 'Real‑time group conversation with pinned resources, reply threads, and mod tools.', icon: 'lightning' },
    { title: 'Direct Messaging', desc: 'DMs between verified profiles to coordinate projects and peer help safely.', icon: 'target' },
    { title: 'Verified Profiles', desc: 'Cohort, program, skills, and interests — context that builds trust and relevance.', icon: 'chart' },
    { title: 'Feedback Box', desc: 'Raise issues privately with optional anonymity and status tracking until resolution.', icon: 'sparkles' },
    { title: 'Search & Mentions', desc: 'Find people, topics, and notices across cohorts; mention peers to loop them in.', icon: 'lightning' },
  ],
  vision: {
    headline: 'Connect, collaborate, and grow — in one place',
    narrative:
      'On day one, you open ConvoHub and know exactly what matters: today’s deadlines, your cohort’s discussion, and DMs you can trust. You pin the rubric, ask the cohort a question, and DM a peer to pair. A concern comes up — you use the Feedback Box with optional anonymity. On the admin side, notice delivery and reads are visible, confusion gets clarified quickly, and communication finally feels calm and effective.',
  },
  tradeoffs: {
    pros: [
      'Academic‑first product language and defaults reduce noise by design.',
      'Verified identities improve trust, relevance, and accountability.',
      'Clear channels (notices / cohort / DMs / feedback) reduce confusion.',
    ],
    cons: [
      'Walled garden risk: some students may resist leaving familiar apps.',
      'Building a new surface requires moderation and onboarding effort.',
      'MVP trims power‑features (e.g., advanced AI moderation) for focus.',
    ],
    risks: [
      'Adoption stalls without champion instructors and clear value moments.',
      'Privacy missteps would erode trust — needs careful policy and UX.',
      'Open chat surfaces can be noisy without sane defaults and mod tools.',
    ],
  },
  research: {
    survey: [
      { label: 'Students missing deadlines due to scattered announcements', value: 78 },
      { label: 'Want a single platform for peer + admin communication', value: 65 },
      { label: 'Prefer verified profiles to reduce spam and doubt', value: 61 },
      { label: 'Would share feedback more often with anonymity', value: 54 },
    ],
    insights: [
      'Competitive: WhatsApp is quick but lacks verification and an official space.',
      'Competitive: Telegram supports large groups but has high spam potential.',
      'Competitive: Discord is powerful yet distracting for academics without focus.',
      'Metrics: DAU/WAU ratio, notice read‑within‑24h, avg replies per notice, cohort engagement.',
    ],
  },
  closing: {
    outcome:
      'ConvoHub reduces noise, increases trust, and brings academic conversations into one place. Students see what matters, when it matters. Instructors reach the right audience, measure delivery, and resolve confusion faster. The culture feels calmer, kinder, and more productive.',
    note: 'This case study highlights product framing, UX architecture, and front‑end craft — from hypothesis and trade‑offs to motion and polish.',
    contactCta: 'Contact Me',
    contactUrl: 'mailto:hello@example.com',
    prototypeUrl: '#overview'
  }
}
