export const siteCopy = {
  brand: "Castra",
  hero: {
    eyebrow: "Inbox & calendar co-pilot",
    title: "Reply in 10 seconds. Book more tours.",
    subtitle:
      "Castra reads new leads, drafts a perfect reply in your voice, and proposes calendar slots—so you never miss a hot lead.",
    primaryCta: "Try the Live Demo",
    secondaryCta: "Join Waitlist",
    trust: ["Agent-approved sending", "No data sold", "SOC 2 in progress"]
  },
  features: [
    { title: "Tone-matched replies", body: "Professional, friendly, high-energy, or luxury—grammatically precise and on-brand." },
    { title: "Smart scheduling", body: "Checks your calendar and proposes time slots automatically—no back-and-forth." },
    { title: "Lead triage", body: "Flags urgency, extracts property details, and highlights next steps." },
    { title: "Your control", body: "Drafts only—nothing sends without your approval." }
  ],
  howItWorks: [
    { step: "01", title: "Connect inbox & calendar", body: "Gmail or Outlook via OAuth. Read-only by default; drafts only." },
    { step: "02", title: "Set your voice", body: "Choose a tone or paste a sample reply to match your style." },
    { step: "03", title: "Review & send", body: "Approve in one click. Everything is logged and editable." }
  ],
  security: {
    bullets: [
      "OAuth & least-privilege scopes",
      "Encryption in transit & at rest",
      "Approval gate (drafts only by default)",
      "No training on your emails without consent"
    ]
  },
  testimonials: [
    { quote: "My response times dropped under 5 minutes. Game changer.", name: "Sam P.", role: "Listing Agent, NYC" },
    { quote: "It sounds like me and books tours automatically.", name: "Ava R.", role: "Buyer’s Agent, LA" }
  ],
  pricing: {
    title: "Simple pricing",
    subtitle: "One plan with everything you need.",
    plan: { name: "Pro", price: "$200/mo", cta: "Start 14-day Trial", bullets: ["Unlimited drafts", "Tone profiles", "Calendar slotting", "Lead triage", "Team-ready soon"] }
  },
  faq: [
    { q: "Does it send without my approval?", a: "No. You review every draft before it goes out." },
    { q: "Will it work with Okta/SSO?", a: "Yes. OAuth works with enterprise SSO; for portals we offer a browser extension soon." },
    { q: "Do you replace my CRM?", a: "No—we help you reply faster and will auto-log to your CRM as integrations roll out." }
  ],
  footer: {
    ctaTitle: "Make time for what matters",
    ctaSubtitle: "Join the waitlist or start a 14-day free trial.",
    ctaButton: "Join Waitlist"
  }
};
