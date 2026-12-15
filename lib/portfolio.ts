import vercelProjects from "@/data/vercel-projects.json";
import type { PortfolioProject } from "./constants";

/** Vercel slugs excluded from public portfolio (infra, duplicates, client one-offs) */
/**
 * Portfolio entries are curated only: a project appears here when it has an
 * entry in PORTFOLIO_META with real copy, and its Vercel deploy is live.
 * New deploys from `npm run sync:vercel` do NOT surface automatically — add a
 * PORTFOLIO_META entry for anything you want shown.
 */
export const FEATURED_VERCEL_SLUGS = [
  "multi-agent-deep-research",
  "complianceforge",
  "interview-with-giri",
  "training-feedback",
  "campaignforge-ai",
  "certforge",
  "research-to-deck",
] as const;

/**
 * The landing-page showcase — deliberately short, and every entry is a product
 * whose production URL was manually verified to load. Keep this list curated by
 * hand: do NOT wire it back to `featured`, or dead Vercel deploys leak onto the
 * homepage again. Re-verify before adding a slug here.
 */
export const HOMEPAGE_SLUGS = [
  "multi-agent-deep-research",
  "certforge",
  "research-to-deck",
  "campaignforge-ai",
  "interview-with-giri",
  "complianceforge",
] as const;

type PortfolioMeta = Omit<PortfolioProject, "url"> & {
  vercelSlug: string;
  /**
   * Display this URL instead of the raw *.vercel.app production URL — for
   * projects fronted by a custom domain. The slug must still resolve to a live
   * deploy, so a deleted project drops out whether or not it has an override.
   */
  urlOverride?: string;
};

/**
 * Curated copy + levels; URLs come from Vercel production deploys.
 *
 * Deliberately NOT listed (portfolio audit, 14 Dec 2026), so don't re-add them:
 *   ai-native-agency (AgencyOS): demo UI, being merged into CampaignForge
 *   ai-financial-analyst: sign-up template only, sunset in favour of Quorum
 *   markdown-to-pdf (IntelliForge Certs): internal tool, merged into CertForge
 *   masterclass-first-agent: one demo chat, now a lab inside the AI Bootcamp
 *   hridlink: private rural telemedicine pilot, not an HR product
 *   linkedin-post-generator: internal tool, linked from IntelliForge Learning
 *   gaas: a consulting page, not a product; linked from founder.intelliforge.tech
 *   buildwithaigiri (MVPLabs): a free programme, shown as a CTA on /portfolio
 *
 * An entry with `status` is shown under "In development" with that badge, not
 * in the live grid. "Live" means: own domain, core flow works without demo
 * data, sign-up, pricing or an explicit free tier, and at least one real user.
 */
const PORTFOLIO_META: PortfolioMeta[] = [
  {
    vercelSlug: "eventsforge",
    urlOverride: "https://eventsforge.intelliforge.tech",
    title: "EventsForge",
    description:
      "Event ticketing and registration platform — publish an event, sell tickets, collect custom registration details, and scan attendees in at the door.",
    tagline: "Sell tickets, collect registrations, scan at the door.",
    tags: ["Events", "Ticketing", "Registrations", "Full Stack"],
    levels: [5],
    icon: "CalendarDays",
  },
  {
    vercelSlug: "multi-agent-deep-research",
    title: "Chronicle",
    description:
      "Market sizing for founders — agents search the web, papers, and news, score every source, flag contradictions, and deliver a cited TAM/SAM/SOM report.",
    tagline: "Market sizing you can defend in the room.",
    tags: ["Market Research", "Multi-Agent", "Citations", "Founders"],
    levels: [4, 5],
    icon: "Brain",
    featured: true,
  },
  {
    vercelSlug: "movemore",
    title: "MoveMore",
    description:
      "Sports booking for Hyderabad — book courts, join pickup games, and enter tournaments in one place.",
    tagline: "Book a court, find a game, join a tournament.",
    tags: ["Sports", "Bookings", "Community", "Hyderabad"],
    levels: [5],
    icon: "Activity",
  },
  {
    vercelSlug: "interview-with-giri",
    urlOverride: "https://vettd-app.com",
    title: "Vettd",
    description:
      "AI hiring intelligence OS — 45-minute structured interviews, scored reports, integrity monitoring, and free candidate practice.",
    tagline: "Structured AI interviews with scored reports and integrity signals.",
    tags: ["Interview AI", "Hiring", "SaaS", "HR Tech"],
    levels: [4, 5],
    icon: "UserCircle",
    featured: true,
  },
  {
    vercelSlug: "training-feedback",
    title: "IntelliForge Learning",
    description:
      "End-to-end AI learning platform for registration, training access, progress tracking, and feedback.",
    tagline: "Register, train, track progress, and collect feedback at scale.",
    tags: ["LMS", "AI Training", "Learning Platform"],
    levels: [1, 2, 5],
    icon: "FileText",
    featured: true,
  },
  {
    vercelSlug: "learning-bootcamp",
    title: "IntelliForge Upskill",
    description:
      "Bootcamp-style upskilling portal for AI foundations, workshops, and structured learning paths.",
    tags: ["LMS", "Bootcamp", "AI Training"],
    levels: [1, 2],
    icon: "FileText",
  },
  {
    vercelSlug: "complianceforge",
    title: "ComplianceForge AI",
    description:
      "EU AI Act compliance for engineering teams — Annex IV evidence packs, GitHub scanning, MLflow ingestion and public trust pages, from €49 a month instead of a consultancy project.",
    tagline: "Ship AI in Europe without the €200K consultancy.",
    tags: ["EU AI Act", "Compliance", "MLOps", "Developer Tools"],
    levels: [4, 5],
    icon: "ShieldCheck",
    featured: true,
  },
  {
    vercelSlug: "pdfforge-frontend",
    title: "PDFForge",
    description:
      "Document toolkit — generate, transform, sign, and extract data from PDFs with AI parsing and templates.",
    tags: ["PDF", "Document AI", "OCR", "SaaS"],
    levels: [2, 5],
    icon: "FilePlus",
    status: "Beta",
  },
  {
    vercelSlug: "interviewcopilot",
    title: "InfinityHire",
    description:
      "AI interview prep for engineers, data scientists and PMs — practise role-specific questions by voice or text, get STAR-format answers tailored to your resume, and follow a 7-day prep plan with debrief scores.",
    tagline: "Practise tech interviews with an AI that knows your role.",
    tags: ["Interview Prep", "Careers", "Voice AI"],
    levels: [4, 5],
    icon: "Users",
  },
  {
    vercelSlug: "hrms-intelliforge",
    title: "Mentor Internship Platform",
    description:
      "Run mentor-led internship programmes in one auditable workspace — invite mentors, onboard interns, track attendance and weekly task logs, collect ratings, and process stipend payouts.",
    tagline: "Run cohorts, track accountability, pay stipends.",
    tags: ["Internships", "Cohorts", "L&D", "Full Stack"],
    levels: [5],
    icon: "Users",
  },
  {
    vercelSlug: "campaignforge-ai",
    title: "CampaignForge AI",
    description:
      "White-label campaign engine for agencies — one brief becomes strategy, SEO, copy, and brand QA under your logo, with human sign-off before anything ships.",
    tagline: "Take on more clients without hiring.",
    tags: ["Marketing AI", "Multi-Agent", "Agencies", "White-Label"],
    levels: [3, 4, 5],
    icon: "Megaphone",
    featured: true,
  },
  {
    vercelSlug: "rlhf-annotation-studio",
    urlOverride: "https://rlhf-studio.intelliforge.tech",
    title: "RLHF Annotation Studio",
    description:
      "Annotation platform for RLHF, SFT, and red-teaming — built for AI labs fine-tuning LLMs.",
    tags: ["RLHF", "LLM Training", "Annotation"],
    levels: [4, 5],
    icon: "Database",
  },
  {
    vercelSlug: "aios-landing",
    title: "AIOS",
    description:
      "Open-source agent harness and India-first hosted platform for building AI agent systems that plan, execute and verify their own work.",
    tags: ["Platform", "AI Agents", "Open Source"],
    levels: [4, 5],
    icon: "Briefcase",
    status: "Waitlist",
  },
  {
    vercelSlug: "citeforge",
    title: "CiteForge",
    description:
      "Generative-engine optimisation for B2B teams — probes ChatGPT, Claude, Perplexity, Gemini and Grok daily to measure whether they cite your brand, then rewrites your pages to earn more citations.",
    tagline: "Get cited by the AI engines people actually ask.",
    tags: ["GEO", "AEO", "AI Search", "Marketing"],
    levels: [4, 5],
    icon: "Globe",
  },
  {
    vercelSlug: "job-hunt-forge",
    title: "Forge Ahead",
    description:
      "AI job search copilot — tailored applications, interview prep, and pipeline tracking for candidates.",
    tags: ["Career", "Job Search", "AI Copilot"],
    levels: [4, 5],
    icon: "Briefcase",
  },
  {
    vercelSlug: "ycworthy",
    title: "YC Worthy",
    description:
      "Startup idea validator and pitch refinement tool powered by AI market and competitor analysis.",
    tags: ["Startups", "Validation", "Pitch"],
    levels: [5],
    icon: "Zap",
  },
  {
    vercelSlug: "remoteforge-web",
    title: "RemoteForge",
    description:
      "AI training gig work from India — which platforms accept Indian applicants, what they pay, how to pass the assessment, and alerts when onboarding reopens.",
    tagline: "Get approved on AI training platforms from India.",
    tags: ["AI Gig Work", "Careers", "India"],
    levels: [5],
    icon: "Users",
    status: "Waitlist",
  },
  {
    vercelSlug: "awaazos",
    urlOverride: "https://awaazdo.store",
    title: "AwaazDo",
    description:
      "Orders and UPI billing for home businesses selling on Instagram and WhatsApp — say what you're making this week in English, Hindi or Kannada, and get a store link with an order-by cut-off, online payments that mark orders paid, and one orders board.",
    tagline: "Take Instagram and WhatsApp orders without the chat chaos.",
    tags: ["Commerce", "Voice AI", "UPI", "Small Business"],
    levels: [4, 5],
    icon: "Mic",
  },
  {
    vercelSlug: "quorum",
    urlOverride: "https://quorum.intelliforge.tech",
    title: "Quorum",
    description:
      "AI research team for boutique investment firms — provenance-first theses, bull/bear debate with a risk committee, decision memory, and audit-ready evidence.",
    tagline: "Defensible investment theses your IC can actually ship.",
    tags: ["Multi-Agent", "Investment Research", "FinTech"],
    levels: [4, 5],
    icon: "Briefcase",
  },
  {
    vercelSlug: "research-to-deck",
    urlOverride: "https://citedeck.intelliforge.tech",
    title: "CiteDeck",
    description:
      "Name a topic and get a cited PowerPoint — screens the OpenAlex corpus, reads the papers that matter, and composes slides with per-bullet citations and speaker notes.",
    tagline: "Fifty papers in, one cited deck out.",
    tags: ["Deep Research", "Citations", "Presentations"],
    levels: [4, 5],
    icon: "FilePlus",
    status: "Beta",
  },
  {
    vercelSlug: "facilityos-nvs",
    title: "FacilityOS",
    description:
      "School operations platform for Navodaya-scale residential schools — facilities, maintenance and AMC tickets, exams and CBSE report cards, and compliance in one role-aware workspace.",
    tagline: "One system for facilities, academics, and compliance.",
    tags: ["EdTech", "Operations", "Multi-Tenant", "Full Stack"],
    levels: [5],
    icon: "Building",
    status: "Pilot",
  },
  {
    vercelSlug: "certforge",
    urlOverride: "https://certforge.intelliforge.tech",
    title: "CertForge",
    description:
      "Verifiable credentials for bootcamps, internships, and events — issue tamper-evident certificates in bulk from CSV or REST, recipients keep them in a public passport, and anyone can verify one from its ID.",
    tagline: "Ship a cohort's credentials in one upload.",
    tags: ["Credentials", "Open Badges", "API", "Full Stack"],
    levels: [5],
    icon: "ShieldCheck",
  },
];

const metaBySlug = new Map(PORTFOLIO_META.map((m) => [m.vercelSlug, m]));

const urlBySlug = new Map(
  vercelProjects.projects
    .filter((p) => p.productionUrl)
    .map((p) => [p.slug, p.productionUrl as string]),
);

function buildProjects(inDevelopment: boolean): PortfolioProject[] {
  const projects: PortfolioProject[] = [];

  for (const meta of PORTFOLIO_META) {
    if (Boolean(meta.status) !== inDevelopment) continue;
    const deployUrl = urlBySlug.get(meta.vercelSlug);
    if (!deployUrl) continue;
    const { vercelSlug: _, urlOverride, ...rest } = meta;
    projects.push({
      ...rest,
      url: urlOverride ?? deployUrl,
      featured:
        rest.featured ??
        FEATURED_VERCEL_SLUGS.includes(
          meta.vercelSlug as (typeof FEATURED_VERCEL_SLUGS)[number],
        ),
    });
  }

  return projects.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.title.localeCompare(b.title);
  });
}

/** Live products only — this is what the "Live Projects" count reports. */
export const portfolioProjects = buildProjects(false);

/** Waitlist, beta and pilot builds, shown in their own labelled section. */
export const inDevelopmentProjects = buildProjects(true);

/** Landing-page projects, in `HOMEPAGE_SLUGS` order, skipping any dropped deploy. */
export function getHomepagePortfolio(): PortfolioProject[] {
  const projects: PortfolioProject[] = [];
  for (const slug of HOMEPAGE_SLUGS) {
    const meta = metaBySlug.get(slug);
    const url = urlBySlug.get(slug);
    if (!meta || !url) continue;
    const { vercelSlug: _, urlOverride, ...rest } = meta;
    projects.push({ ...rest, url: urlOverride ?? url, featured: true });
  }
  return projects;
}

export const homepagePortfolio = getHomepagePortfolio();

export const vercelSyncMeta = {
  syncedAt: vercelProjects.syncedAt,
  totalVercelProjects: vercelProjects.total,
  withProductionUrl: vercelProjects.withProductionUrl,
};
