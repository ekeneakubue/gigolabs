"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    Download,
    ArrowLeft,
    Mail,
    MapPin,
    Globe,
    Github,
    Linkedin,
    Briefcase,
    GraduationCap,
    PlusCircle,
    ExternalLink,
    FileText
} from "lucide-react";

const neu = "rgba(255,255,255,0.55) -8px -8px 16px 0px, rgba(94,104,121,0.3) 8px 8px 16px 0px";
const neuSm = "rgba(255,255,255,0.55) -4px -4px 8px 0px, rgba(94,104,121,0.25) 4px 4px 8px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default function ResumePage() {
    const experiences = [
        {
            company: "TechVibe Solutions",
            role: "Senior Frontend Engineer",
            period: "2022 — Present",
            description: "Leading the development of high-performance Next.js applications, optimizing core web vitals by 40%, and mentoring junior developers.",
            skills: ["Next.js", "TypeScript", "Performance"]
        },
        {
            company: "Creative Logic Studio",
            role: "Product Developer",
            period: "2020 — 2022",
            description: "Designed and implemented scalable UI systems and conversion-focused landing pages for international clients.",
            skills: ["React", "Tailwind CSS", "UI/UX"]
        }
    ];

    const education = [
        {
            school: "University of Technology",
            degree: "B.Sc. Computer Science",
            period: "2016 — 2020",
            location: "Enugu, Nigeria"
        }
    ];

    const [currentCV, setCurrentCV] = useState<{ fileUrl: string } | null>(null);

    useEffect(() => {
        fetch("/api/cv")
            .then(res => res.json())
            .then(data => {
                if (data && !data.error) setCurrentCV(data);
            });
    }, []);

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans py-12 px-6">

            {/* ── TOOLBAR ────────────────────────────────────────────────── */}
            <div className="mx-auto max-w-4xl mb-12 flex items-center justify-between animate-fade-in no-print">
                <Link
                    href="/"
                    className="group flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95"
                    style={{ background: "var(--background)", boxShadow: neuSm }}
                >
                    <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                    Back
                </Link>
                <div className="flex gap-4">
                    {currentCV && (
                        <a
                            href={currentCV.fileUrl}
                            download
                            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-blue-600 font-bold text-sm transition-all hover:scale-[1.03] active:scale-95 shadow-lg group border border-blue-100"
                        >
                            <Download size={18} className="transition-transform group-hover:translate-y-1" />
                            Get PDF
                        </a>
                    )}
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold text-sm transition-all hover:scale-[1.03] active:scale-95 shadow-xl group"
                    >
                        <FileText size={18} className="transition-transform group-hover:scale-110" />
                        Print CV
                    </button>
                </div>
            </div>

            {/* ── RESUME CARD ────────────────────────────────────────────── */}
            <article
                className="mx-auto max-w-4xl rounded-[3rem] overflow-hidden p-8 md:p-16 space-y-16 animate-fade-up"
                style={{ background: "var(--background)", boxShadow: neu }}
            >
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-black/5 pb-12">
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter" style={{ fontFamily: 'var(--font-google-sans)' }}>
                            Ekene Akubue
                        </h1>
                        <p className="text-lg md:text-xl font-bold text-blue-600 uppercase tracking-[0.2em] ml-1">
                            Vibe Coder & Frontend Architect
                        </p>
                        <div className="flex flex-wrap gap-4 pt-2">
                            {[
                                { icon: Mail, label: "hello@ekene.me" },
                                { icon: Globe, label: "ekene.me" },
                                { icon: MapPin, label: "Nigeria" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-[var(--muted-60)] font-semibold">
                                    <item.icon size={14} className="text-blue-500" />
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <a href="#" className="p-3 rounded-xl scale-90" style={{ boxShadow: neuSm }}><Github size={18} /></a>
                        <a href="#" className="p-3 rounded-xl scale-90" style={{ boxShadow: neuSm }}><Linkedin size={18} /></a>
                    </div>
                </header>

                {/* Summary */}
                <section className="space-y-6">
                    <h2 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600/60">Executive Summary</h2>
                    <p className="text-xl md:text-2xl font-medium leading-relaxed max-w-3xl">
                        Product-minded frontend specialist focused on building sleek, high-conversion interfaces.
                        I bridge the gap between design and engineering with <span className="text-blue-600">pixel-perfect execution</span> and scalable architecture.
                    </p>
                </section>

                <div className="grid md:grid-cols-12 gap-16">
                    {/* Left Column: Experience */}
                    <div className="md:col-span-8 space-y-12">
                        <div className="space-y-8">
                            <div className="flex items-center gap-3">
                                <Briefcase className="text-blue-600" size={24} />
                                <h2 className="text-xl font-bold">Experience</h2>
                            </div>
                            <div className="space-y-10 border-l-2 border-black/5 pl-8 ml-3">
                                {experiences.map((exp, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-[var(--background)] bg-blue-600" style={{ boxShadow: neuSm }} />
                                        <div className="space-y-3">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                                <h3 className="text-lg font-bold">{exp.company}</h3>
                                                <span className="text-xs font-bold px-3 py-1 rounded-full text-blue-600" style={{ boxShadow: "0 0 0 1px inset rgba(37,99,235,0.2)" }}>{exp.period}</span>
                                            </div>
                                            <p className="text-blue-600 font-bold text-sm tracking-wide">{exp.role}</p>
                                            <p className="text-[var(--muted-70)] text-sm leading-relaxed">{exp.description}</p>
                                            <div className="flex gap-2 pt-1">
                                                {exp.skills.map(s => (
                                                    <span key={s} className="text-[10px] font-bold text-[var(--muted-45)] uppercase tracking-widest">{s}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-center gap-3">
                                <GraduationCap className="text-blue-600" size={24} />
                                <h2 className="text-xl font-bold">Education</h2>
                            </div>
                            <div className="space-y-6 border-l-2 border-black/5 pl-8 ml-3">
                                {education.map((edu, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-[var(--background)] bg-gray-400" />
                                        <div className="space-y-2">
                                            <h3 className="text-lg font-bold">{edu.school}</h3>
                                            <p className="text-sm font-semibold">{edu.degree}</p>
                                            <div className="flex items-center gap-4 text-xs font-bold text-[var(--muted-45)] uppercase">
                                                <span>{edu.period}</span>
                                                <span>{edu.location}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Skills & Info */}
                    <div className="md:col-span-4 space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-[var(--muted-45)]">Core Arsenal</h2>
                            <div className="flex flex-wrap gap-3">
                                {["Next.js", "React", "TypeScript", "Tailwind", "Node.js", "Prisma", "PostgreSQL", "UI/UX Architecture"].map(s => (
                                    <span
                                        key={s}
                                        className="px-4 py-2 rounded-xl text-xs font-bold"
                                        style={{ background: "var(--background)", boxShadow: neuSm }}
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="p-6 rounded-[2rem] space-y-4" style={{ background: "var(--background)", boxShadow: neuSm }}>
                            <h3 className="font-bold flex items-center gap-2">
                                <PlusCircle size={16} className="text-blue-500" />
                                Notable Projects
                            </h3>
                            <ul className="space-y-3">
                                {["TaskFlow Dashboard", "VibeUI Library", "Nexus CRM"].map(p => (
                                    <li key={p} className="text-sm font-semibold flex items-center justify-between group cursor-pointer hover:text-blue-600 transition-colors">
                                        {p}
                                        <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[var(--muted-45)]">Languages</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold">
                                    <span>English</span>
                                    <span className="text-blue-600">Native</span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-black/5 overflow-hidden">
                                    <div className="h-full w-full bg-blue-600 rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            {/* Footer */}
            <footer className="mt-12 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-[var(--muted-30)]">
                © {new Date().getFullYear()} Ekene Akubue · CV.v1
            </footer>

            {/* Print Styles */}
            <style jsx global>{`
                @media print {
                    .no-print, nav, button, .toolbar, a[href^="/"] {
                        display: none !important;
                    }
                    body {
                        background: white !important;
                        padding: 0 !important;
                    }
                    article {
                        box-shadow: none !important;
                        padding: 0 !important;
                        background: white !important;
                    }
                    .text-blue-600 {
                        color: #2563eb !important;
                    }
                }
            `}</style>
        </div>
    );
}
