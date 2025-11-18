import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, ShieldCheck, Sparkles, Zap, Globe, LineChart, Lock, Layers } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoLoop } from './components/LogoLoop'
import { TextReveal } from './components/TextReveal'
import { TryItPanel } from './components/TryItPanel'
import { Github, Linkedin, Twitter } from "lucide-react"

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Products', target: '#products' },
  { label: 'Solutions', target: '#solutions' },
  { label: 'Enterprise', target: '#enterprise' },
  { label: 'Pricing', target: '#pricing' },
  { label: 'Resources', target: '#resources' },
]

const stats = [
  { value: '$15B+', label: 'Annual payment volume' },
  { value: '82K+', label: 'Businesses onboarded' },
  { value: '99.999%', label: 'Platform uptime' },
]

const features = [
  {
    title: 'Unified Payment OS',
    description: 'Connect cards, UPI, payouts, subscriptions, and lending in a single secure layer.',
    icon: Sparkles,
    accent: 'from-indigo-500/90 to-indigo-400/60 text-white',
    badge: 'Automation',
  },
  {
    title: 'Adaptive Risk Engine',
    description: 'Machine learning scorecards with velocity rules, KYB, and instant reconciliation.',
    icon: ShieldCheck,
    accent: 'from-emerald-500/90 to-teal-400/60 text-white',
    badge: 'Security',
  },
  {
    title: 'Reconciled Intelligence',
    description: 'Finance-grade reporting, disbursal workflows, and autonomous settlements.',
    icon: LineChart,
    accent: 'from-fuchsia-500/90 to-violet-400/60 text-white',
    badge: 'Insights',
  },
]

const productHighlights = [
  {
    title: 'SafePay Flow',
    description: 'A programmable payment stack that routes traffic through 40+ rails, auto retries failures, and optimizes for authorization rates.',
  },
  {
    title: 'SafePay Atlas',
    description: 'Launch globally with embedded FX controls, localized compliance, and single dashboard visibility.',
  },
  {
    title: 'SafePay Pulse',
    description: 'Live intelligence on cohorts, burn, and settlement pipelines so finance teams always stay audit-ready.',
  },
]

const partnerLogos = ['Aurora Bank', 'SprintKart', 'Nexum Cloud', 'PolyAI', 'Northwind', 'Orbit Travels']

const enterprisePillars = [
  {
    title: 'Dedicated pods',
    description: 'Strategic success squads, executive QBRs, and 24/7 on-call support engineers.',
    icon: Sparkles,
  },
  {
    title: 'Bank-grade compliance',
    description: 'PCI-DSS Level 1, tokenized vault, audit trails, and fine-grained policy controls.',
    icon: Lock,
  },
  {
    title: 'Modular stack',
    description: 'Compose payouts, lending, and loyalty flows via programmable primitives.',
    icon: Layers,
  },
]

const heroPills = [
  { label: 'AI Risk HUD', value: '0.002% fraud' },
  { label: 'Realtime FX Mesh', value: '+19% auth lift' },
  { label: 'Programmable payouts', value: '42 active markets' },
]

const resourceArticles = [
  {
    title: 'Designing checkout joy',
    description: 'How SafePay X builds motion-first interactions that keep NPS > 80 across industries.',
  },
  {
    title: 'Global expansion playbook',
    description: 'A tactical guide to launching your fintech product across 40+ new markets in weeks.',
  },
  {
    title: 'Finance automation report',
    description: 'Benchmarks on reconciliation speed, settlement accuracy, and compliance readiness.',
  },
]

function App() {
  const pageRef = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.from('.fade-in', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
      })

      gsap.utils.toArray('.feature-card').forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          opacity: 0,
          y: 30,
          duration: 0.9,
          ease: 'power2.out',
        })
      })

      gsap.utils.toArray('.product-panel').forEach((panel) => {
        gsap.from(panel, {
          scrollTrigger: {
            trigger: panel,
            start: 'top 80%',
          },
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
        })
      })

      const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
      heroTimeline
        .from('.hero-title', { y: 60, opacity: 0, duration: 1 })
        .from('.hero-subtext', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-ctas button', { y: 20, opacity: 0, duration: 0.6, stagger: 0.15 }, '-=0.4')
        .from('.hero-trusted', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')

      gsap.to('.hero-card-tilt', {
        rotateY: 8,
        rotateX: -6,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.orbital-track', {
        rotate: 360,
        duration: 16,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      })

      gsap.to('.floating-pill', {
        y: () => gsap.utils.random(-18, 18),
        x: () => gsap.utils.random(-12, 12),
        rotate: () => gsap.utils.random(-5, 5),
        duration: () => gsap.utils.random(3, 4.5),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.hero-gradient', {
        backgroundPosition: '200% 50%',
        duration: 20,
        repeat: -1,
        ease: 'linear',
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  const handleNavClick = (selector) => {
    const section = selector ? document.querySelector(selector) : null
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div ref={pageRef} className="relative min-h-screen bg-brand-midnight text-slate-100">
      <div className="absolute inset-0 bg-hero-grid" />
      <div className="hero-gradient pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(120deg,rgba(82,113,255,0.25),rgba(62,252,225,0.08),rgba(168,85,247,0.2))] [background-size:200%_200%] mix-blend-screen" />
      <div className="absolute top-32 -left-16 h-72 w-72 rounded-full bg-brand-glow/30 blur-[120px]" />
      <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-brand-accent/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-10 lg:px-10">
        <nav className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-md md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-brand-accent to-brand-primary p-2 shadow-glow">
              <Sparkles className="h-5 w-5 text-slate-950" />
            </div>
            <div>
              <p className="font-display text-lg tracking-tight">SafePay X</p>
              <p className="text-xs uppercase text-slate-400">Intelligent finance OS</p>
            </div>
          </div>
          <div className="flex flex-1 flex-wrap justify-center gap-4 text-sm text-slate-300">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.target)}
                className="bg-transparent text-current transition hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:border-brand-accent hover:text-brand-accent">
            Sign In
          </button>
        </nav>

        <section className="fade-in grid gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="hero-eyebrow text-sm uppercase tracking-[0.4em] text-brand-accent">Next-gen payments</p>
            <h1 className="hero-title mt-6 font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              SafePay X orchestrates enterprise-grade money movement with boutique polish.
            </h1>
            <p className="hero-subtext mt-6 max-w-2xl text-lg text-slate-300">
              Build luminous checkout journeys, automate global receivables, and reconcile payouts in minutes.
              SafePay X channels the Revolut-level fluidity inside a vibrant OS for ambitious teams.
            </p>

            <div className="hero-ctas mt-8 flex flex-wrap gap-4">
              <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary via-indigo-500 to-brand-accent px-6 py-3 font-semibold text-slate-900 shadow-glow transition hover:opacity-95">
                Launch Console <ArrowUpRight className="h-4 w-4" />
              </button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-accent hover:text-brand-accent">
                Talk to Product
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {heroPills.map((pill) => (
                <div key={pill.label} className="floating-pill rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.35em] text-brand-accent">{pill.label}</p>
                  <p className="mt-2 text-sm font-semibold text-white">{pill.value}</p>
                </div>
              ))}
            </div>

            <div className="hero-trusted mt-10 grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Trusted By</p>
              <div className="flex flex-wrap gap-4 text-base font-semibold text-white/80">
                {partnerLogos.map((partner) => (
                  <span key={partner} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="hero-card-tilt glow-card relative z-10 space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/70 to-slate-900/30 p-8 shadow-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Realtime status</p>
                  <p className="mt-2 text-2xl font-semibold text-white">Processing window</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3">
                  <Zap className="h-5 w-5 text-brand-accent" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {stats.map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4">
                    <div>
                      <p className="text-2xl font-semibold text-white">{item.value}</p>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{item.label}</p>
                    </div>
                    <span className="rounded-full bg-brand-accent/10 px-4 py-1 text-xs font-semibold text-brand-accent">Live</span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                <p className="text-sm text-slate-300">Smart routing</p>
                <p className="mt-2 text-lg font-semibold text-white">98.7% success • Auto retries enabled</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>Priority rails</span>
                  <span>UPI • Cards • BNPL</span>
                </div>
              </div>
            </div>
            <div className="motion-orbit pointer-events-none absolute -right-6 top-0 hidden h-64 w-64 items-center justify-center lg:flex">
              <div className="orbital-track relative h-56 w-56 rounded-full border border-brand-accent/30">
                <span className="orbital-dot absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-accent shadow-glow" />
                <span className="orbital-dot absolute bottom-6 left-4 h-2 w-2 rounded-full bg-brand-glow/80" />
              </div>
              <div className="orbital-core absolute flex h-24 w-24 flex-col items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-center">
                <p className="text-[10px] uppercase tracking-[0.35em] text-slate-400">Latency</p>
                <p className="text-2xl font-semibold text-white">42ms</p>
                <p className="text-[10px] text-slate-400">global median</p>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-8 hidden w-48 rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur lg:block">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-300">Experience score</p>
              <p className="mt-3 text-3xl font-semibold text-white">4.98</p>
              <p className="text-sm text-slate-400">Based on 21k live checkout reviews</p>
            </div>
          </div>
        </section>

        <div className="mt-14">
          <LogoLoop />
        </div>

        <TextReveal />

        <div className="mt-16">
          <TryItPanel />
        </div>

        <section id="solutions" className="product-panel py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-brand-accent">Why teams choose us</p>
              <h2 className="mt-2 font-display text-3xl text-white">Purpose-built for modern fintech flows</h2>
      </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-accent hover:text-brand-accent">
              See platform tour <ArrowUpRight className="h-4 w-4" />
        </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="feature-card flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className={`w-12 rounded-2xl bg-gradient-to-br ${feature.accent} p-3`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-accent">{feature.badge}</div>
                  <h3 className="font-display text-xl text-white">{feature.title}</h3>
                  <p className="text-sm text-slate-300">{feature.description}</p>
                  <div className="mt-auto text-sm font-semibold text-brand-accent">Learn more →</div>
                </div>
              )
            })}
          </div>
        </section>

        <section id="enterprise" className="product-panel py-16">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-10 backdrop-blur">
            <div className="text-xs uppercase tracking-[0.35em] text-brand-accent">Enterprise layer</div>
            <div className="mt-4 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h3 className="font-display text-3xl text-white">Premium governance, delivered as a service</h3>
                <p className="mt-4 text-slate-300">
                  Crafted for CFOs, CTOs, and operations teams that demand both velocity and control.
                  Slash approval cycles, enforce policy, and deploy globally — all without compromising experience.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {enterprisePillars.map((pillar) => {
                  const Icon = pillar.icon
                  return (
                    <div key={pillar.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-white/10 p-2">
                          <Icon className="h-4 w-4 text-brand-accent" />
                        </div>
                        <p className="font-semibold text-white">{pillar.title}</p>
                      </div>
                      <p className="mt-3 text-sm text-slate-300">{pillar.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="product-panel py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/30 p-8 shadow-glow">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-slate-400">
                <Globe className="h-4 w-4 text-brand-accent" />
                Integrated rails
              </div>
              <h3 className="font-display text-3xl text-white">Unlock premium journeys across every channel</h3>
              <p className="text-slate-300">
                Design consistent, brand-aligned checkout experiences that feel handcrafted for each customer while keeping compliance guardrails always-on.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {['Adaptive checkout', 'Embedded finance', 'Programmatic payouts', 'Realtime settlements'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {productHighlights.map((product) => (
                <div key={product.title} className="product-panel rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-brand-accent">
                    <ShieldCheck className="h-4 w-4" />
                    Product suite
                  </div>
                  <h4 className="mt-4 font-display text-2xl text-white">{product.title}</h4>
                  <p className="mt-3 text-sm text-slate-300">{product.description}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent">
                    Explore SafePay {product.title.split(' ')[0]}
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="resources" className="product-panel py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-brand-accent">Resources</p>
              <h3 className="mt-2 font-display text-3xl text-white">Playbooks for bold product teams</h3>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-accent hover:text-brand-accent">
              Browse library <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {resourceArticles.map((article) => (
              <article key={article.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Spotlight</p>
                <h4 className="mt-3 font-display text-xl text-white">{article.title}</h4>
                <p className="mt-2 text-sm text-slate-300">{article.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent">
                  Read summary <ArrowUpRight className="h-4 w-4" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="product-panel py-16">
          <div className="rounded-[2.5rem] border border-brand-accent/30 bg-gradient-to-r from-brand-primary/20 via-brand-glow/10 to-brand-accent/20 p-8 text-center text-white shadow-glow">
            <p className="text-xs uppercase tracking-[0.35em] text-brand-accent">Deployment window</p>
            <h3 className="mt-4 font-display text-3xl">Go live in under 10 days</h3>
            <p className="mx-auto mt-3 max-w-2xl text-slate-100">
              Sandbox access in minutes, guided migration playbooks, and premium success engineers ensure your team ships delightful payment flows faster.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
                Schedule a demo
              </button>
              <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:text-brand-accent">
                Download deck
              </button>
            </div>
          </div>
        </section>

        <footer className="mt-32 border-t border-white/10 pt-16 pb-10 text-sm text-slate-400">
  <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">

    {/* BRAND BLOCK */}
    <div>
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent p-2">
          <Globe className="h-5 w-5 text-slate-900" />
        </div>
        <span className="font-display text-xl text-white">SafePay X</span>
      </div>
      <p className="mt-4 max-w-xs text-slate-400">
        The intelligent finance OS for global teams.  
        Move money faster, safer, and with enterprise-grade precision.
      </p>

      {/* Social Icons */}
      <div className="mt-6 flex items-center gap-3">
        <a
          href="#"
          className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur transition-all duration-300 hover:border-brand-accent hover:bg-brand-accent/20"
        >
          <Linkedin className="h-4 w-4 text-white transition-all duration-300 group-hover:scale-110" />
        </a>
        <a
          href="#"
          className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur transition-all duration-300 hover:border-brand-accent hover:bg-brand-accent/20"
        >
          <Twitter className="h-4 w-4 text-white transition-all duration-300 group-hover:scale-110" />
        </a>
        <a
          href="#"
          className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur transition-all duration-300 hover:border-brand-accent hover:bg-brand-accent/20"
        >
          <Github className="h-4 w-4 text-white transition-all duration-300 group-hover:scale-110" />
        </a>
      </div>
    </div>

    {/* PRODUCTS */}
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-accent">
        Products
      </p>
      <div className="mt-4 flex flex-col gap-2 text-white/70">
        <span>SafePay Flow</span>
        <span>SafePay Atlas</span>
        <span>SafePay Pulse</span>
        <span>Global Payouts</span>
        <span>Risk & Fraud Engine</span>
      </div>
    </div>

    {/* SOLUTIONS */}
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-accent">
        Solutions
      </p>
      <div className="mt-4 flex flex-col gap-2 text-white/70">
        <span>Fintech</span>
        <span>eCommerce</span>
        <span>Digital Banks</span>
        <span>Marketplaces</span>
        <span>Enterprise</span>
      </div>
    </div>

    {/* COMPANY */}
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-accent">
        Company
      </p>
      <div className="mt-4 flex flex-col gap-2 text-white/70">
        <span>About Us</span>
        <span>Leadership</span>
        <span>Careers</span>
        <span>Partners</span>
        <span>Press</span>
      </div>
    </div>

    {/* LEGAL */}
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-accent">
        Legal
      </p>
      <div className="mt-4 flex flex-col gap-2 text-white/70">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
        <span>Data Protection</span>
        <span>Compliance</span>
        <span>Security Center</span>
      </div>
    </div>
  </div>

  {/* LOWER BAR */}
  <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row">
    <p>© {new Date().getFullYear()} SafePay X. All rights reserved.</p>
    <p>Made with ❤️ by Divyanshu Gupta</p>
  </div>
</footer>
      </div>
    </div>
  )
}

export default App
