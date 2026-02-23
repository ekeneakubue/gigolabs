import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/app/_lib/prisma";
import { ThemeToggle } from "@/app/_components/ThemeToggle";
import { ProjectGallery } from "@/app/_components/ProjectGallery";

// Shared shadow values
const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await prisma.project.findUnique({
        where: { id },
    });

    if (!project) {
        return notFound();
    }

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans selection:bg-black/5">
            {/* ── HEADER ─────────────────────────────────────────────────── */}
            <header className="sticky top-0 z-30 transition-all duration-300" style={{ background: "var(--background)", boxShadow: "0 4px 12px -2px rgba(0,0,0,0.05)" }}>
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <Link
                        href="/#projects"
                        className="group flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition hover:opacity-70"
                        style={{ background: "var(--background)", boxShadow: neuSm }}
                    >
                        <ArrowLeft />
                        Back
                    </Link>
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <Link href="/" className="font-mono text-sm font-bold tracking-tighter" style={{ boxShadow: neuSm, padding: '8px 12px', borderRadius: '12px' }}>EA</Link>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-6 py-6 space-y-16">

                {/* ── TOP: GALLERY ── */}
                <ProjectGallery
                    title={project.title}
                    mainImage={project.mainImage}
                    images={project.images}
                />

                {/* ── BOTTOM: DETAILS ─────────────────── */}
                <div className="grid gap-10 lg:grid-cols-12 items-start">

                    {/* Primary Info */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-blue-600" style={{ boxShadow: "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px", background: 'var(--background)' }}>
                                    Case Study
                                </span>
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                                {project.title}
                            </h1>
                        </div>

                        {/* Mission Overview */}
                        <div className="rounded-[2rem] p-7 md:p-8 leading-relaxed" style={{ background: "var(--background)", boxShadow: neu }}>
                            <h3 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)]">Project Essence</h3>
                            <div className="space-y-4">
                                {project.longDescription.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
                                    <p key={index} className="text-base md:text-lg text-[var(--muted-70)] font-medium leading-relaxed">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Technical Stack Pills */}
                        <div className="space-y-3">
                            <h4 className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)]">Built With</h4>
                            <div className="flex flex-wrap gap-2.5">
                                {project.stack.map(s => (
                                    <span key={s} className="rounded-full px-4 py-2 text-xs font-semibold" style={{ background: "var(--background)", boxShadow: neuSm }}>
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Secondary Info & CTAs */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Summary Grid */}
                        <div className="grid grid-cols-1 gap-4">
                            <div className="rounded-2xl p-5" style={{ background: "var(--background)", boxShadow: neuSm }}>
                                <h4 className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)]">My Role</h4>
                                <p className="mt-1 text-base font-bold">{project.role}</p>
                            </div>
                            <div className="rounded-2xl p-5" style={{ background: "var(--background)", boxShadow: neuSm }}>
                                <h4 className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)]">Timeline</h4>
                                <p className="mt-1 text-base font-bold">
                                    {new Date(project.createdAt).getFullYear()} — Present
                                </p>
                            </div>
                        </div>

                        {/* Launch Actions */}
                        <div className="flex flex-col gap-3 pt-2">
                            {project.liveLink && (
                                <a
                                    href={project.liveLink}
                                    target="_blank"
                                    className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 px-8 py-5 text-lg font-bold text-white transition hover:scale-[1.02] active:scale-[0.98] shadow-xl"
                                >
                                    <GlobeIcon />
                                    Launch Live Site
                                </a>
                            )}
                            <div className="grid grid-cols-2 gap-3">
                                {project.codeLink && (
                                    <a
                                        href={project.codeLink}
                                        target="_blank"
                                        className="flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold transition hover:opacity-80 active:scale-95"
                                        style={{ background: "var(--background)", boxShadow: neu }}
                                    >
                                        <CodeIcon />
                                        Repo
                                    </a>
                                )}
                                <button className="flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold transition hover:opacity-80 active:scale-95" style={{ background: "var(--background)", boxShadow: neuSm }}>
                                    <ShareIcon />
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

// ── Icons ──────────────────────────────────────────────────────────
function ArrowLeft() {
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
        </svg>
    );
}
function GlobeIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    );
}
function CodeIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
        </svg>
    );
}
function ShareIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
        </svg>
    );
}
