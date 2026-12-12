export const caseStudy = {
  hero: {
    title: 'ConvoHub — Education',
    tagline: 'A student-first communication hub that unifies announcements, cohort chats, DMs, and safe feedback — all in one trusted space.',
    cta: 'View Prototype',
    ctaUrl: '#features',
  },
  background: {
    summary:
      'Modern cohorts coordinate on WhatsApp/Telegram where messages get buried, profiles are unverified, and privacy is uncertain. Important notices are missed, and there’s no official channel to raise concerns. Accredian asked: what if communication lived in a focused, student-only space with verified identities, clear notice delivery, and a respectful culture by design? ConvoHub explores that answer.',
    problems: [
      { text: 'Academic conversations compete with memes and spam in generic apps; signal is low and context is lost.', icon: 'MessageSquare' },
      { text: 'Students mute noisy groups; announcements fail to reach when it matters, causing missed deadlines.', icon: 'BellRing' },
      { text: 'No verified identity — impersonation risk, reduced trust, and accountability gaps.', icon: 'ShieldAlert' },
      { text: 'Sensitive issues lack a safe reporting path; fear of judgment discourages honest feedback.', icon: 'ShieldCheck' },
      { text: 'Admins lack visibility: which notices were read, where confusion persists, and which cohorts need attention.', icon: 'LineChart' },
    ],
  },
  impact: [
    { icon: 'CircleCheck', metric: 90, suffix: '%', desc: 'Target for notice read-rate within 24h', color: 'from-emerald-400 to-green-500' },
    { icon: 'MessageCircleOff', metric: 60, suffix: '%', desc: 'Reduction in WhatsApp reliance for official comms', color: 'from-green-500 to-cyan-500' },
    { icon: 'Heart', metric: 85, suffix: '%', desc: 'Target for improved student satisfaction score', color: 'from-cyan-500 to-blue-500' },
  ],
  features: [
    { title: 'Notice Board', desc: 'Priority announcements with read receipts and gentle reminders to reduce missed deadlines.', icon: 'Bell' },
    { title: 'Cohort Chat', desc: 'Real‑time group conversation with pinned resources, reply threads, and mod tools.', icon: 'Users' },
    { title: 'Direct Messaging', desc: 'DMs between verified profiles to coordinate projects and peer help safely.', icon: 'Send' },
    { title: 'Verified Profiles', desc: 'Cohort, program, skills, and interests — context that builds trust and relevance.', icon: 'BadgeCheck' },
    { title: 'Feedback Box', desc: 'Raise issues privately with optional anonymity and status tracking until resolution.', icon: 'Archive' },
    { title: 'Search & Mentions', desc: 'Find people, topics, and notices across cohorts; mention peers to loop them in.', icon: 'Search' },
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
      github: 'https://github.com/Harshit-Kumar-Patel/',
      portfolio: 'https://harshitpatel-portfolio.netlify.app/',
    },
  },
}
