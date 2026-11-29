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
  title: "Custom Software Development Company in London, UK | LIMINIQ",
  description:
    "Senior custom software development and SaaS engineering for London and UK businesses. Milestone-based delivery, 100% IP ownership, and seamless GMT/BST overlap.",
  path: "/services/custom-software-development-london",
});

const CAPABILITIES = [
  {
    icon: Code2,
    title: "High-Performance Web Platforms & SaaS",
    desc: "Production Next.js, React, and TypeScript web architectures built for sub-second page loads, SEO dominance, and high-concurrency reliability across UK and European markets.",
  },
  {
    icon: Database,
    title: "Scalable Cloud Backends & Databases",
    desc: "PostgreSQL and resilient serverless architectures engineered with strict relational normalization, automated migrations, high-availability clusters, and UK data compliance.",
  },
  {
    icon: Server,
    title: "Open Banking, FinTech & API Ecosystems",
    desc: "Secure RESTful and GraphQL APIs connecting payment systems (Stripe, GoCardless, Wise), accounting software (Xero, QuickBooks), and external enterprise databases.",
  },
  {
    icon: ShieldCheck,
    title: "UK GDPR Compliance & Security Hardening",
    desc: "Institutional data protection, role-based access control (RBAC), end-to-end data encryption (AES-256 / TLS 1.3), automated vulnerability scanning, and strict UK GDPR adherence.",
  },
  {
    icon: Layers,
    title: "Operational Automation & Business Portals",
    desc: "Custom client portals, workflow engines, and operations dashboards that replace fragile spreadsheets and streamline repetitive operational tasks.",
  },
  {
    icon: GitBranch,
    title: "Legacy Codebase Refactoring",
    desc: "Disciplined modernization of legacy software stacks to maintainable TypeScript micro-frontends and cloud architectures with zero service disruption.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Technical Discovery & Scope Definition",
    desc: "We analyze your user journeys, data requirements, and technical dependencies to produce an unambiguous technical SOW with guaranteed milestones and fixed budgets.",
    timeline: "Week 1",
  },
  {
    step: "02",
    title: "System Architecture & Clickable Prototype",
    desc: "Our architects map database schemas and API specifications while UI designers build an interactive Tailwind-based prototype for complete pre-code alignment.",
    timeline: "Weeks 2–3",
  },
  {
    step: "03",
    title: "Milestone-Gated Sprint Delivery",
    desc: "Bi-weekly sprint releases with automated GitHub CI/CD deployments and direct communication with senior engineers in Slack and Linear.",
    timeline: "Weeks 4–8",
  },
  {
    step: "04",
    title: "QA Hardening, Security Review & Launch",
    desc: "Comprehensive integration tests, load testing, security review, and zero-downtime production deployment on Vercel, AWS, or Cloudflare.",
    timeline: "Weeks 9–10",
  },
  {
    step: "05",
    title: "100% IP Transfer & Handover",
    desc: "Full transfer of all code repositories, cloud infrastructure, and architectural documentation, backed by optional ongoing SLA maintenance.",
    timeline: "Post-Launch",
  },
];

const FAQS = [
  {
    question: "Why do London and UK businesses choose LIMINIQ?",
    answer:
      "UK businesses choose LIMINIQ for elite engineering execution at 50% lower cost compared to Central London software agencies. We provide extensive daily working overlap during UK business hours (GMT/BST), transparent milestone contracts in GBP (£), and direct access to senior architects without account manager layers.",
  },
  {
    question: "What is the typical cost of custom software development for UK clients?",
    answer:
      "Custom software and SaaS applications typically range from £3,000 to £14,000+ depending on architectural scope, user roles, and integrations. Focused MVP sprints start around £2,800. We provide fixed-price, itemized quotes after the initial technical discovery call.",
  },
  {
    question: "How do you manage communication with UK clients?",
    answer:
      "We operate with 4–6 hours of synchronous daily overlap with the UK workday (GMT/BST). Daily updates occur via Slack or Microsoft Teams, task progress is tracked on Linear or Jira, and weekly video demos are held via Zoom or Google Meet.",
  },
  {
    question: "Is LIMINIQ compliant with UK GDPR?",
    answer:
      "Yes. We design and build architectures strictly adhering to UK GDPR principles, including data minimization, encryption at rest and in transit, privacy by design, and secure cloud storage in EU/UK hosting regions upon request.",
  },
  {
    question: "Do UK clients retain full ownership of the intellectual property?",
    answer:
      "Yes, 100%. All source code, database architectures, and documentation are transferred in full to your company upon milestone completion under standard UK-compatible commercial IP agreements.",
  },
];

export default function CustomSoftwareLondonPage() {
  const serviceData = serviceSchema({
    name: "Custom Software Development in London",
    slug: "custom-software-development-london",
    serviceType: "Software Development",
    description:
      "Bespoke custom software development, web applications, and SaaS engineering for businesses in London and across the United Kingdom.",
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
          { name: "Custom Software Development London", path: "/services/custom-software-development-london" },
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
                London &amp; UK Delivery Pod
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-blue-200/80 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                GMT / BST Timezone Overlap
              </span>
            </div>

            <h1 className="mb-6 font-[family-name:var(--font-heading)] text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Custom Software Development Company in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-200 to-indigo-300">
                London, UK
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-blue-100/90 sm:text-xl font-normal">
              Scale your operational efficiency with production-grade web applications, multi-tenant SaaS architectures,
              and bespoke software engineered by senior developers with seamless UK business hours overlap.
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
                View UK &amp; Global Case Studies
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
                <span className="block font-mono text-2xl font-bold text-white">GMT</span>
                <span className="text-xs text-blue-200/70">UK Timezone Overlap</span>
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
              Engineering Excellence for London Startups &amp; Enterprises
            </h2>
            <p>
              London is Europe&apos;s leading tech hub, demanding high development standards, rigorous security, and fast
              delivery velocity. High agency fees and scarce local developer talent often slow down ambitious roadmaps.
            </p>
            <p>
              LIMINIQ delivers dedicated senior engineering pods directly aligned with your London team. We build
              scalable web applications, fintech platforms, and internal tools in modern TypeScript and Next.js, backed
              by fixed-milestone pricing, GBP billing, and full intellectual property assignment.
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
              What We Build for UK Businesses
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From customer-facing SaaS applications to automated business operations, here is how we engineer your systems.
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

      {/* UK Advantage */}
      <section className="py-20 bg-slate-50">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                UK Client Benefits
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
                The Advantage of Partnering With LIMINIQ in the UK
              </h2>
              <div className="mt-6 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Partnering with LIMINIQ combines senior-level technical depth with capital-efficient sprint execution:
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Synchronous UK Hours:</strong> 4–6 hours of direct daily
                      working overlap with London time (GMT/BST).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Capital-Efficient Delivery:</strong> Save 40–50% compared to
                      London agency rates while maintaining senior code quality.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">GBP Billing:</strong> Direct invoicing in British Pounds (£)
                      with milestone-gated sign-off.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">100% IP &amp; Code Ownership:</strong> Comprehensive legal
                      assignment of all code and intellectual property.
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
              Frequently Asked Questions About Software Development in London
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
