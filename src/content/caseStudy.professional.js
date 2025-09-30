export const caseStudy = {
  hero: {
    title: 'ConvoHub — Professional',
    tagline: 'A focused hub where teams align on announcements, collaborate in channels, DM securely, and surface feedback — without the noise.',
    cta: 'View Prototype',
    ctaUrl: '#features',
  },
  background: {
    summary:
      'Organizations juggle Slack/Teams/Email where critical updates get buried in chatter. Visibility is fragmented, privacy/compliance risks add anxiety, and there’s no single source of truth. What if communication lived in a secure, role-aware space with clear announcement delivery, structured team channels, and a trusted feedback path? ConvoHub explores that answer.',
    problems: [
      { text: 'Project updates and decisions get scattered across tools; context is lost and duplication grows.', icon: 'GitMerge' },
      { text: 'Important announcements drown in channel noise, causing missed milestones and rework.', icon: 'Megaphone' },
      { text: 'Limited verification/clarity of roles and teams leads to confusion and slower execution.', icon: 'BadgeCheck' },
      { text: 'Sensitive issues lack safe reporting options; fear of repercussions silences feedback.', icon: 'ShieldAlert' },
      { text: 'Leaders lack visibility into who saw what, where blockers are, and which teams need support.', icon: 'LineChart' },
    ],
  },
  impact: [
    { icon: 'CircleCheck', metric: 90, suffix: '%', desc: 'Target for milestone announcement read-rate within 24h', color: 'from-emerald-400 to-green-500' },
    { icon: 'MessageCircleOff', metric: 70, suffix: '%', desc: 'Reduction in time lost due to missed updates', color: 'from-green-500 to-cyan-500' },
    { icon: 'Heart', metric: 80, suffix: '%', desc: 'Improved manager visibility/satisfaction score', color: 'from-cyan-500 to-blue-500' },
  ],
  features: [
    { title: 'Notice Board', desc: 'Org/team announcements with pins, read receipts, and reminders for dependable delivery.', icon: 'Bell' },
    { title: 'Team Chat', desc: 'Real‑time channels with file sharing, threaded replies, and admin moderation.', icon: 'Users' },
    { title: 'Direct Messaging', desc: 'Privacy‑preserving 1:1 DMs for quick clarifications and unblockers.', icon: 'Send' },
    { title: 'Verified Profiles', desc: 'Role, department, skills, and links — clarity that speeds coordination.', icon: 'BadgeCheck' },
    { title: 'Feedback Box', desc: 'Anonymous or attributed feedback with routing to HR/leads and status tracking.', icon: 'Archive' },
    { title: 'Search & Mentions', desc: 'Find topics, people, and notices across projects; @mention to loop stakeholders in.', icon: 'Search' },
  ],
  vision: {
    headline: 'Align, execute, and grow — in one place',
    narrative:
      'On day one, your team opens ConvoHub to see prioritized project notices, active channel threads, and DMs that keep momentum. Decisions and milestones are pinned and searchable. Feedback flows safely to the right owners. Leaders get visibility into reach and engagement, resolving confusion before it turns into delays.',
  },
  tradeoffs: {
    pros: [
      'Role‑aware defaults and channels reduce noise by design.',
      'Verified profiles improve trust, routing, and accountability.',
      'Clear surfaces (notices / channels / DMs / feedback) streamline execution.',
    ],
    cons: [
      'Change management required to shift behavior from incumbent tools.',
      'Moderation and governance policies needed to uphold standards.',
    ],
    risks: [
      'Adoption stalls without clear value moments and executive sponsorship.',
      'Privacy/compliance missteps would erode trust — requires strong guardrails.',
      'Open channels can be noisy without sane defaults and moderation.',
    ],
  },
  research: {
    survey: [
      { label: 'Teams missing updates due to fragmented tools', value: 72 },
      { label: 'Desire for a single source of truth for announcements', value: 69 },
      { label: 'Prefer verified org profiles for clarity and trust', value: 64 },
      { label: 'Comfortable sharing feedback if anonymity is available', value: 57 },
    ],
    insights: [
      'Competitive: Slack/Teams are powerful but can bury critical updates.',
      'Competitive: Email lacks read tracking and conversational context.',
      'Competitive: Discord offers flexibility but is rarely enterprise‑governed.',
      'Metrics: DAU/WAU, read‑within‑24h for notices, action item closure time, cross‑team response SLAs.',
    ],
  },
  closing: {
    outcome:
      'ConvoHub aligns teams in a secure, focused hub. Announcements land, channels stay purposeful, and DMs move work forward. Leaders gain visibility without micro‑management. Teams deliver faster with fewer misses and less noise.',
    note: 'This case study highlights product strategy, UX architecture, and front‑end craft — from hypothesis and trade‑offs to motion and polish.',
    contactCta: 'Contact Me',
    contactUrl: 'mailto:hello@example.com',
    prototypeUrl: '#overview',
  },
  personal: {
    name: 'Harshit Kumar Patel',
    title: 'Aspiring Product Manager',
    bio: 'A passionate product enthusiast bridging the gap between user needs and business goals through technology and user-centric design.',
    location: 'Chennai, India',
    email: 'work.harshitpatel@gmail.com',
    phone: '+91 6386226495',
    resumeUrl: '/resume.pdf',
    availability: 'Open for freelancing or internships',
    socials: {
      linkedin: 'https://www.linkedin.com/in/harshit-patel-900729205/',
      github: 'https://github.com/Harhsit-Kumar-Patel/',
      portfolio: 'https://harshitpatel-portfolio.netlify.app/',
    },
  },
}
