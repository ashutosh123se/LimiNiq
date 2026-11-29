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
  title: "Custom Software Development Company in Dubai, UAE | LIMINIQ",
  description:
    "Top custom software and SaaS engineering for Dubai and UAE enterprises. We build high-performance web apps, cloud backends, and AI systems with senior velocity.",
  path: "/services/custom-software-development-dubai",
});

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Enterprise Web Applications & Portals",
    desc: "Sub-second Next.js and TypeScript web platforms built for speed, responsiveness, and multi-lingual English/Arabic support. Secure client portals, commerce systems, and business platforms.",
  },
  {
    icon: Database,
    title: "Scalable Cloud & Multi-Tenant Databases",
    desc: "Robust PostgreSQL and distributed cloud architectures designed for high transactional throughput, zero data corruption, automated backup protocols, and strict region-specific residency.",
  },
  {
    icon: Server,
    title: "Fintech, Payment & ERP Integrations",
    desc: "Custom REST and GraphQL microservices integrating payment gateways (Stripe, Network International, Telr, Checkout.com), local ERPs, CRMs, and real-time webhook infrastructure.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security & Data Governance",
    desc: "Rigorous authorization models (RBAC), end-to-end data encryption (AES-256), rate limiting, and compliance with UAE and international data protection standards.",
  },
  {
    icon: Layers,
    title: "Operations Dashboards & Workflow Automation",
    desc: "Custom admin consoles, automated reporting pipelines, and internal tools that eliminate manual spreadsheet tracking across operations, supply chain, and client onboarding.",
  },
  {
    icon: GitBranch,
    title: "Legacy System Modernization",
    desc: "Deconstruct monolithic or outdated software into fast, scalable microservices and serverless architectures with zero interruption to your live business operations.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Technical Discovery & Scope Lock",
    desc: "We analyze your business workflows, architecture requirements, and integrations to produce an unambiguous technical SOW with exact milestone deadlines and fixed-fee costs.",
    timeline: "Week 1",
  },
  {
    step: "02",
    title: "System Architecture & Interactive Prototype",
    desc: "Our lead engineers map out clean database schemas and API contracts while designers build clickable high-fidelity prototypes for complete stakeholder validation before coding.",
    timeline: "Weeks 2–3",
  },
  {
    step: "03",
    title: "Milestone-Gated Sprint Delivery",
    desc: "Bi-weekly sprint releases with live staging deployments, GitHub CI/CD, and direct collaboration with senior engineers on Slack and Linear.",
    timeline: "Weeks 4–8",
  },
  {
    step: "04",
    title: "QA Hardening, Security Audit & Launch",
    desc: "Automated end-to-end tests, load simulation, security penetration review, and seamless production deployment onto AWS, Cloudflare, or Vercel.",
    timeline: "Weeks 9–10",
  },
  {
    step: "05",
    title: "100% IP Transfer & Handover",
    desc: "Complete ownership transfer of all code repositories, cloud infrastructure, and documentation, backed by dedicated SLA maintenance options.",
    timeline: "Post-Launch",
  },
];

const FAQS = [
  {
    question: "Why do Dubai and UAE companies partner with LIMINIQ?",
    answer:
      "Businesses in Dubai, Abu Dhabi, and the wider GCC region choose LIMINIQ for Silicon Valley-grade engineering without local agency markups. With convenient Gulf Standard Time (GST, GMT+4) overlap, AED/USD multi-currency billing, senior architect-led delivery, and 100% code ownership, we deliver high-velocity software builds with complete transparency.",
  },
  {
    question: "What is the typical cost of custom software development for UAE clients?",
    answer:
      "Custom software and SaaS applications typically range from $4,000 to $18,000 (AED 15,000 to AED 65,000+) based on scope, third-party integrations, and complexity. Focused MVP sprints or automation systems start around $3,000 (AED 11,000). Every engagement has fixed milestone pricing with zero surprise charges.",
  },
  {
    question: "How do you coordinate across timezones with Dubai clients?",
    answer:
      "Our engineering studio operates with extensive daily overlap with Gulf Standard Time (GST). We run daily asynchronous updates on Slack, sprint tracking on Linear, and weekly synchronous video reviews on Zoom or Google Meet during standard UAE business hours.",
  },
  {
    question: "Do you support bilingual English and Arabic applications?",
    answer:
      "Yes. We architect web applications with native internationalization (i18n), right-to-left (RTL) layout switching, and localized content formatting for Arabic and English audiences across the Middle East.",
  },
  {
    question: "Who owns the code and intellectual property?",
    answer:
      "You own 100% of all intellectual property, source code, database architectures, and cloud infrastructure. We operate under comprehensive mutual NDAs and clear IP assignment agreements.",
  },
];

export default function CustomSoftwareDubaiPage() {
  const serviceData = serviceSchema({
    name: "Custom Software Development in Dubai",
    slug: "custom-software-development-dubai",
    serviceType: "Software Development",
    description:
      "Enterprise-grade custom software development, web applications, and SaaS engineering for businesses in Dubai and the UAE.",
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
          { name: "Custom Software Development Dubai", path: "/services/custom-software-development-dubai" },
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
                Dubai &amp; UAE Delivery Pod
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-blue-200/80 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                GST Timezone Overlap (GMT+4)
              </span>
            </div>

            <h1 className="mb-6 font-[family-name:var(--font-heading)] text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Custom Software Development Company in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-200 to-indigo-300">
                Dubai, UAE
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-blue-100/90 sm:text-xl font-normal">
              Accelerate your digital operations with high-performance web applications, multi-tenant SaaS platforms,
              and bespoke enterprise software engineered by senior developers with seamless Gulf timezone alignment.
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
                View UAE &amp; Global Deliveries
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
                <span className="block font-mono text-2xl font-bold text-white">GST</span>
                <span className="text-xs text-blue-200/70">GMT+4 Working Overlap</span>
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
              Software Engineered for High-Growth UAE Businesses
            </h2>
            <p>
              Dubai and the United Arab Emirates are leading global innovation hubs. Growing businesses need robust,
              tailor-made software platforms that adapt to unique regional requirements, multi-currency commerce, and
              rapid customer acquisition.
            </p>
            <p>
              At LIMINIQ, we architect mission-critical custom applications for founders, logistics leaders, and
              enterprises across Dubai, Abu Dhabi, and Sharjah. We combine modern full-stack development (Next.js,
              TypeScript, PostgreSQL) with agile milestone delivery, giving you world-class software without the
              overhead of traditional consulting agencies.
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
              What We Build for UAE Clients
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From customer-facing SaaS products to internal operations automation, here is how we power your systems.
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
              Transparent milestone-gated sprints. Complete visibility into code, timelines, and progress.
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

      {/* Regional Advantage */}
      <section className="py-20 bg-slate-50">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                UAE Client Benefits
              </span>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
                The Advantage of Partnering With LIMINIQ in the GCC
              </h2>
              <div className="mt-6 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Selecting LIMINIQ gives your organization a high-velocity development partner with deep enterprise
                  expertise:
                </p>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Seamless Timezone Overlap:</strong> Convenient GMT+4 business
                      hour coordination with zero communication lag.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Multi-Currency Transactions:</strong> Simple invoicing in AED or
                      USD via international wire, Stripe, or Wise.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Direct Senior Architect Access:</strong> Communicate directly
                      with the senior engineers building your system.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">100% IP &amp; Code Transfer:</strong> Complete ownership of all
                      code, databases, and deployment keys.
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
                Explore how we combine custom engineering with AI agents and rapid MVP execution:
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
              Frequently Asked Questions About Software Development in Dubai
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
