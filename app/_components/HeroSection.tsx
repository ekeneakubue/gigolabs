"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CopyEmailButton } from "./CopyEmailButton";
import Link from "next/link";


/* ── Shared shadow tokens ─────────────────────────────────────────── */
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuLg = "rgba(255,255,255,0.55) -8px -8px 16px 0px, rgba(94,104,121,0.4) 8px 8px 16px 0px";

type Profile = {
    name: string;
    role: string;
    bio: string;
    email: string;
    location: string;
    links: {
        github: string;
        linkedin: string;
        whatsapp: string;
        instagram: string;
    };
};

export function HeroSection({ profile }: { profile: Profile }) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 60);
        return () => clearTimeout(t);
    }, []);

    function enter(delayMs: number): React.CSSProperties {
        return {
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(22px)",
            transition: `opacity 0.65s cubic-bezier(0.22,0.68,0,1.2) ${delayMs}ms,
                   transform 0.65s cubic-bezier(0.22,0.68,0,1.2) ${delayMs}ms`,
        };
    }

    return (
        <section
            className="relative grid gap-10 border-b border-black/8 py-10 lg:grid-cols-12 lg:items-center min-h-[calc(100dvh-65px)] content-center"
            style={{ isolation: "isolate" }}
        >
            {/* ── Left copy ─────────────────────────────────────────────────── */}

            <div className="space-y-7 lg:col-span-7" style={{ position: "relative", zIndex: 1 }}>

                {/* Status pill */}
                <span
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
                    style={{ background: "var(--background)", color: "var(--foreground)", boxShadow: neuSm, ...enter(80) }}
                >
                    <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: "var(--foreground)", opacity: 0.45 }} />
                    Available for freelance and full-time roles
                </span>

                {/* Headline */}
                <h1
                    className="text-balance text-3xl tracking-tight sm:text-4xl lg:text-5xl"
                    style={{ ...enter(180), fontFamily: "var(--font-google-sans)", fontWeight: 500 }}
                >
                    Building Digital Products people love to use.
                </h1>



                {/* Bio */}
                <p
                    className="max-w-xl text-base leading-7 sm:text-lg"
                    style={{ color: "var(--muted-65)", ...enter(280) }}
                >
                    {profile.bio}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3" style={enter(370)}>
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:-translate-y-px"
                        style={{ background: "var(--background)", color: "var(--foreground)", boxShadow: neu }}
                    >
                        View Projects
                        <ArrowRight />
                    </a>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-80 active:opacity-60"
                        style={{ background: "var(--background)", color: "var(--foreground)", boxShadow: neuSm }}
                    >
                        Let's Talk
                        <MessageIcon />
                    </Link>
                    <CopyEmailButton
                        email={profile.email}
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-80"
                        style={{ background: "var(--background)", color: "var(--muted-65)", boxShadow: neuInset }}
                    />
                </div>

                {/* Social pills */}
                <div className="flex flex-wrap items-center gap-2 text-sm" style={{ color: "var(--muted-60)", ...enter(450) }}>
                    {[
                        { label: profile.location, icon: <PinIcon />, href: null },
                        { label: "GitHub", icon: <GitHubIcon />, href: profile.links.github },
                        { label: "LinkedIn", icon: <LinkedInIcon />, href: profile.links.linkedin },
                        { label: "WhatsApp", icon: <WhatsAppIcon />, href: profile.links.whatsapp },
                    ].map(({ label, icon, href }) =>
                        href ? (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition hover:opacity-70 hover:-translate-y-px"
                                style={{ background: "var(--background)", boxShadow: neuSm }}
                            >
                                {icon}{label}
                            </a>
                        ) : (
                            <span
                                key={label}
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1"
                                style={{ background: "var(--background)", boxShadow: neuSm }}
                            >
                                {icon}{label}
                            </span>
                        )
                    )}
                </div>
            </div>

            {/* ── Right: photo card ─────────────────────────────────────────── */}
            <div className="lg:col-span-5" style={{ ...enter(220), position: "relative", zIndex: 1 }}>
                <div className="relative overflow-hidden rounded-2xl" style={{ boxShadow: neuLg }}>
                    <Image
                        src="/images/me.jpg"
                        alt="Ekene Akubue"
                        width={900}
                        height={1100}
                        className="h-[360px] w-full object-cover transition duration-700 hover:scale-[1.03]"
                        priority
                    />
                </div>
                <p className="mt-3 text-sm" style={{ color: "var(--muted-55)" }}>
                    {profile.name} · {profile.role}
                </p>
            </div>
        </section>
    );
}

/* ── Icons ────────────────────────────────────────────────────────── */
function ArrowRight() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
function PinIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
            <path d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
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
function LinkedInIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <rect x="2" y="9" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="4" cy="5" r="2" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}
function WhatsAppIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.366A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.954 7.954 0 0 1-4.078-1.12l-.292-.174-3.035.832.804-3.12-.19-.301A7.954 7.954 0 0 1 4 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8z" />
        </svg>
    );
}

function MessageIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
    );
}
