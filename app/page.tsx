import Image from "next/image";
import { ScrollToTop } from "./_components/ScrollToTop";
import { SkillsSection } from "./_components/SkillsSection";
import { HeroSection } from "./_components/HeroSection";
import { ThemeToggle } from "./_components/ThemeToggle";
import { ParticleCanvas } from "./_components/ParticleCanvas";
import { projects } from "./_lib/projects";
import Link from "next/link";
import { FileText } from "lucide-react";

// Shared shadow values
const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuLg = "rgba(255,255,255,0.55) -8px -8px 16px 0px, rgba(94,104,121,0.4) 8px 8px 16px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

import prisma from "./_lib/prisma";

export default async function Home() {
  const profile = {
    name: "Ekene Akubue",
    role: "Frontend Engineer & Product Developer",
    bio: "I design and build scalable, conversion-focused digital products with strong attention to detail, performance, and clear user journeys.",
    email: "ekeneakubue@gmail.com",
    location: "Nigeria",
    links: {
      github: "https://github.com/ekeneakubue",
      linkedin: "https://www.linkedin.com/in/ekeneakubue/",
      whatsapp: "https://wa.me/08032744865",
      instagram: "https://www.instagram.com/ekeneakubue/",
    },
  } as const;

  const activeCV = await prisma.cV.findFirst({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  const dbProjects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Full-width background particles for Hero & Header area */}
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-full overflow-hidden pointer-events-none">
        <ParticleCanvas />
      </div>

      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-30"
        style={{
          background: "var(--background)",
          boxShadow: "rgba(255,255,255,0.55) 0 -2px 6px 0, rgba(94,104,121,0.25) 0 4px 8px 0",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Wordmark */}
          <div className="flex items-center gap-3">
            <div
              className="grid h-9 w-9 place-items-center rounded-xl"
              style={{
                background: "var(--background)",
                color: "var(--foreground)",
                boxShadow: neuSm,
              }}
            >
              <span className="font-mono text-sm font-bold tracking-tighter">EA</span>
            </div>
            <span className="hidden text-sm font-semibold tracking-wide sm:block">
              {profile.name}
            </span>
          </div>

          {/* Nav */}
          <nav className="hidden items-center gap-1 sm:flex">
            {["Projects", "Skills", "About", "Admin"].map((label) => (
              <Link
                key={label}
                href={label === "Admin" ? "/login" : `#${label.toLowerCase()}`}
                className="nav-link rounded-full px-4 py-2 text-sm transition"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/contact"
              className="rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-80 active:opacity-60"
              style={{
                background: "var(--background)",
                color: "var(--foreground)",
                boxShadow: neuSm,
              }}
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6">

        {/* ── HERO ───────────────────────────────────────────────────── */}
        <HeroSection profile={profile} />

        {/* ── PROJECTS ───────────────────────────────────────────────── */}
        <section id="projects" className="py-16 sm:py-20 animate-fade-up [animation-delay:200ms]">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--muted-45)" }}>
              Featured Work
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Selected Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {dbProjects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1"
                style={{
                  background: "var(--background)",
                  boxShadow: neu,
                }}
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={project.mainImage || "/images/placeholder.jpg"}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/8" />
                </div>
                <div className="space-y-3 p-5">
                  <h3 className="text-base font-semibold tracking-tight">{project.title}</h3>
                  <p className="text-sm leading-6 line-clamp-2" style={{ color: "var(--muted-65)" }}>
                    {project.description}
                  </p>

                  <div className="flex justify-center pt-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-px"
                      style={{
                        background: "var(--background)",
                        color: "var(--foreground)",
                        boxShadow: neuSm,
                      }}
                    >
                      Project detail <ArrowRight />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {dbProjects.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <p className="text-[var(--muted-45)] italic">No projects found. Check back soon!</p>
              </div>
            )}
          </div>
        </section>

        {/* ── SKILLS ─────────────────────────────────────────────────── */}
        <SkillsSection />

        {/* ── ABOUT ──────────────────────────────────────────────────── */}
        <section
          id="about"
          className="border-t border-black/8 min-h-[100vh] flex items-center py-20 animate-fade-up [animation-delay:300ms]"
        >
          <div className="mx-auto w-full grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--muted-45)" }}>
                  About
                </p>
                <h2 className="text-4xl font-bold tracking-tight lg:text-5xl" style={{ fontFamily: "var(--font-google-sans)" }}>How I work</h2>
                <p className="text-lg leading-8" style={{ color: "var(--muted-70)" }}>
                  I partner with founders and teams to turn ideas into polished,
                  production-ready products. My process balances product strategy,
                  robust frontend engineering, and measurable business outcomes.
                </p>
                <p className="text-lg leading-8" style={{ color: "var(--muted-70)" }}>
                  Clean code, thoughtful UX, and zero compromise on performance —
                  that's how every project gets shipped.
                </p>
              </div>

              <div className="pt-4">
                <Link
                  href={activeCV ? activeCV.fileUrl : "/resume"}
                  target={activeCV ? "_blank" : undefined}
                  className="inline-flex items-center gap-3 rounded-2xl px-8 py-4 text-base font-bold transition-all hover:scale-[1.02] active:scale-95 group"
                  style={{
                    background: "var(--background)",
                    color: "var(--foreground)",
                    boxShadow: neu,
                  }}
                >
                  <FileText size={20} className="text-blue-600 transition-transform group-hover:scale-110" />
                  View My CV
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              {[
                { label: "Delivery", value: "On time, always" },
                { label: "Stack", value: "Next.js · React · TypeScript" },
                { label: "Process", value: "Strategy → Build → Ship" },
                { label: "Availability", value: "Freelance & Full-time" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 rounded-2xl px-6 py-5 transition-transform hover:scale-[1.01]"
                  style={{
                    background: "var(--background)",
                    boxShadow: neu,
                  }}
                >
                  <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "var(--muted-45)" }}>
                    {label}
                  </span>
                  <span className="text-right text-base font-semibold" style={{ color: "var(--foreground)" }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ────────────────────────────────────────────────── */}
        <section className="py-16 sm:py-20 animate-fade-up [animation-delay:340ms]">
          <div
            className="relative overflow-hidden rounded-3xl p-8 sm:p-12"
            style={{
              background: "var(--background)",
              boxShadow: neuLg,
            }}
          >
            {/* subtle inner texture lines */}
            <div className="pointer-events-none absolute inset-0 rounded-3xl" style={{ boxShadow: neuInset, opacity: 0.5 }} />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--muted-45)" }}>
                  Get in Touch
                </p>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Let's build something great together.
                </h2>
                <p className="max-w-md text-sm leading-7" style={{ color: "var(--muted-65)" }}>
                  Have a project in mind? Tell me what you're building and I'll
                  come back with a plan.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                {/* Primary — raised */}
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition hover:-translate-y-px"
                  style={{
                    background: "var(--background)",
                    color: "var(--foreground)",
                    boxShadow: neu,
                  }}
                >
                  Email me <ArrowRight />
                </a>
                {/* Secondary — inset */}
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition hover:opacity-70"
                  style={{
                    background: "var(--background)",
                    color: "var(--muted-65)",
                    boxShadow: neuInset,
                  }}
                >
                  View GitHub <GitHubIcon />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer className="mt-4" style={{ background: "#000000" }}>
        <div className="mx-auto max-w-6xl px-6 py-10">
          {/* Social icon tiles */}
          <div className="flex items-center justify-center gap-5 mb-6">
            {[
              { href: profile.links.whatsapp, label: "WhatsApp", icon: <WhatsAppIconWhite /> },
              { href: profile.links.github, label: "GitHub", icon: <GitHubIconWhite /> },
              { href: profile.links.linkedin, label: "LinkedIn", icon: <LinkedInIconWhite /> },
              { href: profile.links.instagram, label: "Instagram", icon: <InstagramIconWhite /> },
            ].map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl transition duration-200 hover:opacity-60 hover:-translate-y-0.5"
                style={{ background: "#1a1a1a" }}
              >
                {icon}
              </a>
            ))}
          </div>

          <div
            className="flex flex-col items-center justify-between gap-2 text-sm sm:flex-row"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            <span>© {new Date().getFullYear()} {profile.name}.</span>
            <a href={`mailto:${profile.email}`} className="transition hover:text-white">
              {profile.email}
            </a>
          </div>
        </div>
      </footer>
      <ScrollToTop />
    </div>
  );
}

// ── Icons ──────────────────────────────────────────────────────────
function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path d="M9 19c-4 1.5-4-2.5-5-3m10 5v-3.1c0-.9.3-1.6.8-2.1-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C19 3 20 3.3 20 3.3c.6 1.6.2 2.8.1 3.1.8.9 1.2 2 1.2 3.3 0 4.5-2.7 5.5-5.3 5.8.5.5.9 1.3.9 2.6V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── White versions for black footer ─────────────────────────────── */
function GitHubIconWhite() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path d="M9 19c-4 1.5-4-2.5-5-3m10 5v-3.1c0-.9.3-1.6.8-2.1-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C19 3 20 3.3 20 3.3c.6 1.6.2 2.8.1 3.1.8.9 1.2 2 1.2 3.3 0 4.5-2.7 5.5-5.3 5.8.5.5.9 1.3.9 2.6V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LinkedInIconWhite() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
      <rect x="2" y="9" width="4" height="12" rx="1" stroke="white" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="4" cy="5" r="2" stroke="white" strokeWidth="2" />
    </svg>
  );
}

function WhatsAppIconWhite() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.366A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.954 7.954 0 0 1-4.078-1.12l-.292-.174-3.035.832.804-3.12-.19-.301A7.954 7.954 0 0 1 4 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8z" />
    </svg>
  );
}

function InstagramIconWhite() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1" fill="white" />
    </svg>
  );
}
