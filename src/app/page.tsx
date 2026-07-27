import Link from "next/link";
import HeroNetwork from "@/components/HeroNetwork";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import {
  IconInstagram,
  IconFacebook,
  IconLinkedin,
  IconWhatsapp,
  IconGoogle,
  IconVideo,
  IconBrush,
  IconBadge,
  IconPen,
  IconBrowser,
  IconMegaphone,
  IconSparkle,
  IconChart,
  IconHeart,
  IconCheck,
  IconArrowRight,
  IconPlay,
} from "@/components/icons";

const SERVICES = [
  {
    icon: <IconInstagram className="h-6 w-6" />,
    title: "Social Media Management",
    description:
      "Build a strong and consistent brand presence across Instagram, Facebook, LinkedIn, and other platforms with strategic content planning, audience engagement, and performance-driven growth.",
  },
  {
    icon: <IconWhatsapp className="h-6 w-6" />,
    title: "WhatsApp Marketing",
    description:
      "Reach customers directly through personalized WhatsApp campaigns, automated messaging, customer support workflows, and lead nurturing strategies.",
  },
  {
    icon: <IconMegaphone className="h-6 w-6" />,
    title: "Facebook & Instagram Marketing",
    description:
      "Increase brand awareness, engagement, and conversions through professionally managed social media campaigns and targeted advertising.",
  },
  {
    icon: <IconLinkedin className="h-6 w-6" />,
    title: "LinkedIn Management",
    description:
      "Establish authority, generate B2B leads, and build professional credibility with optimized LinkedIn content and profile management.",
  },
  {
    icon: <IconBrowser className="h-6 w-6" />,
    title: "Website Design & Development",
    description:
      "Create modern, responsive, and conversion-focused websites that represent your brand professionally and turn visitors into customers.",
  },
  {
    icon: <IconVideo className="h-6 w-6" />,
    title: "Reels & Video Production",
    description:
      "Capture attention with engaging short-form videos, reels, promotional content, and creative storytelling that drives audience interaction.",
  },
  {
    icon: <IconBrush className="h-6 w-6" />,
    title: "Graphic Design",
    description:
      "Design visually appealing creatives, social media posts, banners, brochures, advertisements, and marketing materials that strengthen your brand identity.",
  },
  {
    icon: <IconBadge className="h-6 w-6" />,
    title: "Logo & Brand Identity Design",
    description:
      "Build a memorable brand with professionally crafted logos, visual identities, brand guidelines, and marketing assets.",
  },
  {
    icon: <IconPen className="h-6 w-6" />,
    title: "Content Creation",
    description:
      "Develop compelling content that educates, engages, and converts your target audience across multiple digital channels.",
  },
  {
    icon: <IconGoogle className="h-6 w-6" />,
    title: "Paid Advertising",
    description:
      "Generate quality leads and maximize ROI with strategic advertising campaigns on Facebook, Instagram, Google, and LinkedIn.",
  },
];

const WHY_US = [
  {
    icon: <IconChart className="h-6 w-6" />,
    title: "Strategy-Driven Approach",
    description:
      "Every campaign is backed by research, audience insights, and clear business objectives.",
  },
  {
    icon: <IconSparkle className="h-6 w-6" />,
    title: "Creative Excellence",
    description:
      "Our team combines innovative ideas with compelling visual design to create memorable brand experiences.",
  },
  {
    icon: <IconChart className="h-6 w-6" />,
    title: "Result-Oriented Marketing",
    description:
      "We focus on measurable growth, lead generation, engagement, and business outcomes — not just vanity metrics.",
  },
  {
    icon: <IconBrowser className="h-6 w-6" />,
    title: "End-to-End Solutions",
    description:
      "From branding and content creation to website development and advertising, everything is managed under one roof.",
  },
  {
    icon: <IconHeart className="h-6 w-6" />,
    title: "Dedicated Support",
    description:
      "We work closely with our clients, ensuring transparency, collaboration, and continuous improvement.",
  },
  {
    icon: <IconBadge className="h-6 w-6" />,
    title: "Affordable Growth Solutions",
    description:
      "Professional digital marketing services tailored to businesses of all sizes and budgets.",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We understand your business, goals, audience, and competitors.",
  },
  {
    number: "02",
    title: "Planning & Execution",
    description: "We create customized marketing strategies and execute campaigns effectively.",
  },
  {
    number: "03",
    title: "Content & Creative Development",
    description: "Our team designs engaging content, graphics, videos, and marketing assets.",
  },
  {
    number: "04",
    title: "Optimization & Growth",
    description: "We continuously analyze performance, optimize campaigns, and scale results.",
  },
];

const RESULTS = [
  "Increase Brand Awareness",
  "Generate Quality Leads",
  "Improve Customer Engagement",
  "Build Professional Online Presence",
  "Drive More Website Traffic",
  "Achieve Sustainable Business Growth",
];

const STATS = [
  { value: 120, suffix: "+", label: "Brands grown" },
  { value: 3.4, suffix: "x", label: "Avg. engagement lift", decimals: 1 },
  { value: 45, suffix: "+", label: "Campaigns delivered" },
  { value: 8, suffix: "yrs", label: "Combined experience" },
];

const TESTIMONIALS = [
  {
    quote:
      "FeedCraft Media transformed our online presence and helped us attract more customers than ever before.",
    name: "Priya Nair",
    role: "Founder, Aurora Skincare",
    initials: "PN",
  },
  {
    quote:
      "Their creative content and marketing strategies delivered outstanding results for our business.",
    name: "Marcus Webb",
    role: "Owner, Northbound Coffee",
    initials: "MW",
  },
  {
    quote:
      "Professional, responsive, and focused on results. Highly recommended.",
    name: "Elena Sato",
    role: "Brand Director, Pulse Fitness",
    initials: "ES",
  },
];

export default function Home() {
  return (
    <main className="flex-1 overflow-x-hidden bg-background">
      {/* HERO */}
      <section
        id="top"
        className="relative isolate overflow-hidden bg-gradient-to-b from-brand-navy-dark via-brand-navy-dark to-brand-navy pt-40 pb-20 text-white lg:pt-48"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 right-[-8rem] h-[34rem] w-[34rem] rotate-12 rounded-full bg-gradient-to-b from-brand-tan/25 to-transparent blur-3xl" />
          <div className="blob-b absolute bottom-[-12rem] left-[-8rem] h-96 w-96 rounded-full bg-brand-slate/15 blur-3xl" />
        </div>

        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90 uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-tan animate-soft-pulse" />
              India &amp; Worldwide
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Your Brand Deserves Better Than{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">&ldquo;Just Posting.&rdquo;</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-full bg-brand-tan/40 sm:bottom-2"
                />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-white/80">
              We craft content that stops scrolls, builds trust, and turns followers into
              customers.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mx-auto mt-4 max-w-xl text-white/60">
              FeedCraft Media handles everything — social media, websites, reels, and paid
              ads — so you can focus on running your business.
            </p>
          </Reveal>
          <Reveal delay={280}>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-cream px-6 py-3 text-sm font-semibold text-brand-navy transition-all hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg hover:shadow-black/20"
              >
                Get Free Consultation
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <IconPlay className="h-4 w-4" />
                View Our Work
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={360} className="relative mt-14 px-6 lg:mt-20">
          <p className="mb-6 text-center text-xs font-semibold tracking-wide text-white/40 uppercase">
            Every platform you rely on. One feed, powered by FC.
          </p>
          <HeroNetwork />

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8 text-center">
            {STATS.slice(0, 3).map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-white sm:text-3xl">
                  <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
                </p>
                <p className="mt-1 text-xs text-white/50 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-brand-tan uppercase">
              01 / About Us
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
              We Don&apos;t Just Market Businesses. We Build Digital Growth Engines.
            </h2>
            <p className="mt-5 text-neutral-600">
              FeedCraft Media started with two people, one mission, and a lot of ideas. We
              believe great marketing isn&apos;t about posting every day — it&apos;s about
              saying the right thing to the right people at the right time.
            </p>
            <p className="mt-4 text-neutral-600">
              Whether you&apos;re a local business in India or a growing brand worldwide, we
              bring strategy, creativity, and execution together under one roof.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-6 self-start">
            {STATS.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 90}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-transform hover:-translate-y-1"
              >
                <p className="text-3xl font-semibold text-brand-navy">
                  <Counter value={item.value} suffix={item.suffix} decimals={item.decimals ?? 0} />
                </p>
                <p className="mt-1 text-sm text-neutral-500">{item.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-28 bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-brand-tan uppercase">
              02 / Services
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
              Complete Digital Solutions for Modern Businesses
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <Reveal
                key={service.title}
                delay={(i % 3) * 90}
                className="group rounded-2xl border border-black/5 bg-background p-7 transition-all hover:-translate-y-1 hover:border-brand-navy/15 hover:shadow-lg hover:shadow-brand-navy/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-white transition-colors group-hover:bg-brand-navy-dark">
                  {service.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-brand-navy">{service.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{service.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-brand-tan uppercase">
            03 / Why Choose Us
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Why Businesses Choose FeedCraft Media
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 90}
              className="relative overflow-hidden rounded-2xl border border-black/5 bg-white p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cream text-brand-navy">
                {item.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-brand-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="scroll-mt-28 bg-brand-navy py-24 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-brand-cream uppercase">
              04 / Our Growth Process
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              A Simple, Repeatable Path from Idea to Impact
            </h2>
          </Reveal>
          <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden
              className="absolute top-[2.1rem] right-0 left-0 hidden h-px bg-white/10 lg:block"
            />
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 110} className="relative">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-brand-cream ring-1 ring-white/15">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-white/60">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section id="results" className="scroll-mt-28 bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="text-sm font-semibold tracking-wide text-brand-tan uppercase">
                05 / Results
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
                Transforming Businesses Through Digital Excellence
              </h2>
              <p className="mt-5 text-neutral-600">We help businesses:</p>
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {RESULTS.map((result, i) => (
                  <Reveal key={result} delay={i * 60} as="span">
                    <li className="flex items-start gap-2.5 text-sm font-medium text-brand-navy">
                      <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-tan" />
                      {result}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120} className="relative">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-navy to-brand-navy-dark p-10 text-white shadow-xl">
                <div
                  aria-hidden
                  className="animate-spin-slow absolute -top-16 -right-16 h-56 w-56 rounded-full border border-dashed border-white/10"
                />
                <p className="text-sm font-semibold tracking-wide text-brand-cream uppercase">
                  Since day one
                </p>
                <div className="mt-8 grid grid-cols-2 gap-8">
                  {STATS.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-3xl font-semibold sm:text-4xl">
                        <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
                      </p>
                      <p className="mt-1 text-sm text-white/60">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-brand-tan uppercase">
            06 / Testimonials
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            What Our Clients Say
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 100}
              className="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-7 transition-transform hover:-translate-y-1"
            >
              <blockquote className="text-neutral-700">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-navy text-sm font-semibold text-white">
                  {t.initials}
                </span>
                <span>
                  <p className="text-sm font-semibold text-brand-navy">{t.name}</p>
                  <p className="text-sm text-neutral-500">{t.role}</p>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="portfolio" className="scroll-mt-28 px-6 pb-24">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-navy via-brand-navy to-brand-navy-dark px-8 py-16 text-center text-white shadow-2xl sm:px-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="blob-a absolute top-[-6rem] left-[-4rem] h-72 w-72 rounded-full bg-brand-tan/20 blur-3xl" />
            <div className="blob-b absolute right-[-4rem] bottom-[-6rem] h-72 w-72 rounded-full bg-brand-cream/10 blur-3xl" />
          </div>
          <p className="text-sm font-semibold tracking-wide text-brand-cream uppercase">
            Let&apos;s Grow Together
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to Grow Your Business Online?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Partner with FeedCraft Media and unlock the full potential of digital marketing,
            social media, branding, and website development.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-cream px-6 py-3 text-sm font-semibold text-brand-navy transition-all hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg hover:shadow-black/10"
            >
              Book a Free Strategy Call
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Start Your Growth Journey
            </Link>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-28 bg-white py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-brand-tan uppercase">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy">
              Let&apos;s craft your next feed.
            </h2>
            <p className="mt-5 max-w-md text-neutral-600">
              Tell us about your brand and what you&apos;re trying to grow. We reply within
              one business day.
            </p>
            <div className="mt-8 space-y-2 text-brand-navy">
              <p className="font-medium">hello@feedcraftmedia.com</p>
              <p className="font-medium">+91 98765 43210</p>
            </div>
            <div className="mt-6 flex gap-3">
              {[IconInstagram, IconFacebook, IconLinkedin, IconWhatsapp].map((Icon, i) => (
                <span
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form className="space-y-4 rounded-2xl border border-black/5 bg-background p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Name"
                  className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-brand-navy placeholder-neutral-400 outline-none focus:border-brand-navy"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-brand-navy placeholder-neutral-400 outline-none focus:border-brand-navy"
                />
              </div>
              <textarea
                placeholder="Tell us about your project"
                rows={4}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-brand-navy placeholder-neutral-400 outline-none focus:border-brand-navy"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-dark"
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-black/5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 text-sm text-neutral-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} FeedCraft Media. All rights reserved.</p>
          <p>India &amp; Worldwide</p>
        </div>
      </footer>
    </main>
  );
}
