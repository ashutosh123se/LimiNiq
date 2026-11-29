import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Database,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Server,
  Building2,
  ChevronRight,
  GitBranch,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, serviceSchema, faqPageSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software Development Company for US Startups | LIMINIQ",
  description:
    "Silicon Valley-grade custom software, SaaS architectures, and autonomous AI agents for US startups and enterprises. Fixed sprints and US timezone overlap.",
  path: "/services/custom-software-development-usa",
});

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Next.js & TypeScript Web Platforms",
    desc: "Sub-second, Core Web Vitals-optimized web applications and SaaS frontends built in modern Next.js 15, React, and Tailwind CSS for maximum conversion velocity.",
  },
  {
    icon: Database,
    title: "Scalable Cloud Backends & Databases",
    desc: "PostgreSQL, Supabase, and distributed vector database architectures engineered for enterprise scale, automated migrations, high concurrency, and zero downtime.",
  },
  {
    icon: Server,
    title: "Stripe, Auth & Third-Party API Integrations",
    desc: "End-to-end integration of Stripe billing, Clerk/Auth0 authentication, Salesforce/HubSpot CRMs, AI models (OpenAI, Anthropic), and mission-critical webhooks.",
  },
  {
    icon: ShieldCheck,
    title: "SOC 2 & Enterprise Security Standards",
    desc: "Hardened security infrastructure: role-based access control (RBAC), end-to-end AES-256 encryption, OWASP Top 10 protection, and automated code vulnerability scanning.",
  },
  {
    icon: Layers,
    title: "Internal Tools & Workflow Automation",
    desc: "Custom administrative consoles, ETL data pipelines, and internal tools that eliminate manual operations and automate customer onboarding at scale.",
  },
  {
    icon: GitBranch,
    title: "Dedicated Engineering Pods",
    desc: "Plug-and-play senior full-stack pods that integrate directly into your sprint cycle, GitHub repository, and Linear/Jira workflow to accelerate your product roadmap.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Technical Discovery & Scope Definition",
    desc: "We analyze your product vision, data models, and integrations to deliver an unambiguous Statement of Work with fixed milestone deadlines and predictable pricing.",
    timeline: "Week 1",
  },
  {
    step: "02",
    title: "Architecture & Clickable Tailwind Prototype",
    desc: "Our architects map database schemas and API contracts while designers build an interactive high-fidelity prototype so you can test UX flows before coding begins.",
    timeline: "Weeks 2–3",
  },
  {
    step: "03",
    title: "Milestone-Gated Sprint Delivery",
    desc: "Two-week agile sprints with automated GitHub CI/CD deployments and direct communication with senior engineers in Slack. Zero middle management.",
    timeline: "Weeks 4–8",
  },
  {
    step: "04",
    title: "QA Hardening, Security Audit & Launch",
    desc: "Rigorous automated integration tests, load testing, security review, and zero-downtime deployment to Vercel, AWS, or Cloudflare infrastructure.",
    timeline: "Weeks 9–10",
  },
  {
    step: "05",
    title: "100% IP Transfer & Handover",
    desc: "Complete transfer of all source code, database architectures, and cloud credentials under a Delaware-standard IP assignment agreement.",
    timeline: "Post-Launch",
  },
];

const FAQS = [
  {
    question: "Why do US startups and enterprises partner with LIMINIQ?",
    answer:
      "US founders and engineering leaders choose LIMINIQ to escape inflated domestic agency rates ($150–$250/hr) without sacrificing code quality. We provide senior full-stack engineers with 5+ years of experience, guaranteed milestone pricing in USD ($), daily US Eastern (EST) and Pacific (PST) timezone overlap, and 100% code ownership.",
  },
  {
    question: "What is the typical cost of custom software development for US clients?",
    answer:
      "Full custom software and SaaS applications typically range from $4,500 to $20,000+ depending on architectural scope and third-party integrations. Rapid SaaS MVP sprints start at $3,500. We provide fixed-price, itemized quotes after the initial technical discovery call.",
  },
  {
    question: "How do you coordinate across timezones with US teams?",
    answer:
      "Our team provides 4–5 hours of synchronous daily overlap with US business hours (EST and CST) and maintains active communication for PST teams. We use Slack for asynchronous updates, Linear for sprint tracking, and Google Meet or Zoom for weekly milestone demos.",
  },
  {
    question: "Do US clients retain full ownership of the intellectual property?",
    answer:
      "Yes, 100%. All source code, database architectures, API credentials, and documentation are assigned in full to your company under standard US-compatible commercial IP agreements and mutual NDAs.",
  },
  {
    question: "How do invoicing and payments work for US clients?",
    answer:
      "We invoice in US Dollars (USD) via Stripe, direct US ACH/wire transfers, or Wise. Payments are tied strictly to approved sprint deliverables and milestones — you only pay as code is verified and shipped.",
  },
];

export default function CustomSoftwareUSAPage() {
  const serviceData = serviceSchema({
    name: "Custom Software Development for US Startups",
    slug: "custom-software-development-usa",
    serviceType: "Software Development",
    description:
      "Silicon Valley-grade custom software, SaaS architectures, and autonomous AI agents for US startups and enterprises.",
  });

  const faqData = faqPageSchema(FAQS);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <JsonLd data={serviceData} />
      {faqData && <JsonLd data={faqData} />}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Custom Software Development USA", path: "/services/custom-software-development-usa" },
        ])}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1F3A] pt-28 pb-20 text-white lg:pt-36 lg:pb-28">
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle at 80% 20%, rgba(59,130,246,0.35) 0%, transparent 60%)",
          }}
        />

        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-200 backdrop-blur">
                <Sparkles size={13} className="text-blue-300" />
                US Delivery Pod
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-blue-200/80 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                US EST / CST Timezone Overlap
              </span>
            </div>

            <h1 className="mb-6 font-[family-name:var(--font-heading)] text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Custom Software Development Company for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-200 to-indigo-300">
                US Startups &amp; Enterprises
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-blue-100/90 sm:text-xl font-normal">
              Ship production-ready SaaS platforms, custom web applications, and autonomous AI agents with senior
              engineering velocity, fixed milestone pricing, and seamless US timezone overlap.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400"
              >
                Schedule Technical Discovery
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
              >
                View US &amp; Global Case Studies
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
              <div>
                <span className="block font-mono text-2xl font-bold text-white">100%</span>
                <span className="text-xs text-blue-200/70">Code Ownership</span>
              </div>
              <div>
                <span className="block font-mono text-2xl font-bold text-white">5+ Yrs</span>
                <span className="text-xs text-blue-200/70">Senior Engineers Only</span>
              </div>
              <div>
                <span className="block font-mono text-2xl font-bold text-white">EST/CST</span>
                <span className="text-xs text-blue-200/70">Live Daily Overlap</span>
              </div>
              <div>
                <span className="block font-mono text-2xl font-bold text-white">Fixed</span>
                <span className="text-xs text-blue-200/70">Milestone Pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Context */}
      <section className="border-b border-slate-200/80 bg-white py-16">
        <div className="section-container max-w-4xl">
          <div className="space-y-6 text-base leading-relaxed text-slate-700 sm:text-lg">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-slate-900 sm:text-3xl">
              Silicon Valley Engineering Quality Without the Overhead
            </h2>
            <p>
              Hiring senior developers in the US has become extraordinarily expensive, with agency rates exceeding
              $150–$250/hour and typical onboarding times dragging for months. Startups and scaling businesses need
              immediate engineering velocity to beat competitors to market.
            </p>
            <p>
              LIMINIQ provides US founders with dedicated pods of senior full-stack architects who write production-grade
              TypeScript, Next.js, and PostgreSQL code daily. We work directly with your product roadmap in Slack and Linear,
              operating under transparent fixed-milestone contracts and standard US intellectual property assignment agreements.
            </p>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 bg-slate-50">
        <div className="section-container">
          <div className="mb-14 max-w-2xl">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Technical Capabilities
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
              What We Build for US Clients
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From high-growth SaaS applications to internal operations automation, here is how we engineer your systems.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-heading)] text-lg font-bold text-slate-900">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Pipeline */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="section-container">
          <div className="mb-14 max-w-2xl">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Predictable Delivery
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our 5-Stage Engineering Methodology
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Structured milestone sprints. Complete visibility into code, timelines, and progress.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:bg-slate-50"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-2xl font-extrabold text-blue-600">{step.step}</span>
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-slate-900 sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 max-w-2xl">{step.desc}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-700 shadow-2xs">
                  {step.timeline}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* US Advantage */}
      <section className="py-20 bg-slate-50">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                US Client Benefits
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
                The Advantage of Partnering With LIMINIQ in the US
              </h2>
              <div className="mt-6 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Partnering with LIMINIQ gives your organization an elite engineering team with rapid execution velocity:
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Synchronous US Working Hours:</strong> Daily overlap with
                      Eastern (EST) and Central (CST) business days.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">50–60% Capital Efficiency:</strong> Achieve top-tier code
                      quality at a fraction of US onshore consulting rates.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">USD Billing:</strong> Direct invoicing in US Dollars ($)
                      via Stripe or US bank ACH transfer.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">100% IP &amp; Code Ownership:</strong> Complete legal
                      assignment of all code, repositories, and architecture.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="mb-4 font-[family-name:var(--font-heading)] text-xl font-bold text-slate-900">
                Related Capabilities &amp; Case Studies
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Discover how we integrate custom engineering with autonomous AI automation and rapid MVP development:
              </p>
              <div className="space-y-3">
                <Link
                  href="/services/ai-automation"
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-400 hover:bg-blue-50/50"
                >
                  <span className="font-semibold text-slate-900 text-sm">Enterprise AI Automation &amp; Agents</span>
                  <ChevronRight size={16} className="text-slate-400" />
                </Link>
                <Link
                  href="/services/saas-mvp-development"
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-400 hover:bg-blue-50/50"
                >
                  <span className="font-semibold text-slate-900 text-sm">SaaS MVP Development Sprints</span>
                  <ChevronRight size={16} className="text-slate-400" />
                </Link>
                <Link
                  href="/portfolio/leadflow-ai"
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-400 hover:bg-blue-50/50"
                >
                  <span className="font-semibold text-slate-900 text-sm">LeadFlow AI — Platform Case Study</span>
                  <ChevronRight size={16} className="text-slate-400" />
                </Link>
                <Link
                  href="/pricing"
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-400 hover:bg-blue-50/50"
                >
                  <span className="font-semibold text-slate-900 text-sm">Transparent Starting Rates &amp; Models</span>
                  <ChevronRight size={16} className="text-slate-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Clear Answers
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Frequently Asked Questions About Software Development for US Clients
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-slate-200 p-6 bg-slate-50/60">
                <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-slate-900 sm:text-lg">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
