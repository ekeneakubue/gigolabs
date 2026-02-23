"use client";

import { useEffect, useRef, useState } from "react";

const skills = [
    { name: "Next.js", category: "Framework", delay: 0 },
    { name: "React", category: "Library", delay: 70 },
    { name: "TypeScript", category: "Language", delay: 140 },
    { name: "Tailwind CSS", category: "Styling", delay: 210 },
    { name: "Node.js", category: "Runtime", delay: 280 },
    { name: "UI Engineering", category: "Practice", delay: 350 },
    { name: "Accessibility", category: "Standards", delay: 420 },
    { name: "Design Systems", category: "Architecture", delay: 490 },
    { name: "Performance", category: "Optimization", delay: 560 },
    { name: "REST APIs", category: "Integration", delay: 630 },
    // AI Tools
    { name: "Cursor", category: "AI Tool", delay: 700 },
    { name: "Antigravity", category: "AI Tool", delay: 770 },
    { name: "GitHub Copilot", category: "AI Tool", delay: 840 },
    { name: "v0 by Vercel", category: "AI Tool", delay: 910 },
    { name: "Claude", category: "AI Tool", delay: 980 },
];

// Each card gets a unique gentle drift timing so they feel alive at different rates
const floatDurations = [6.8, 7.6, 8.2, 7.1, 9.0, 6.5, 8.7, 7.3, 9.4, 6.9, 7.8, 8.4, 7.0, 9.2, 6.6];
const floatDelays = [0, 1.2, 2.5, 0.7, 3.1, 1.8, 0.4, 2.9, 1.5, 3.6, 0.9, 2.1, 3.4, 1.1, 2.7];

const NEU = "var(--shadow-light) -6px -6px 12px 0px, var(--shadow-dark) 6px 6px 12px 0px";
const NEU_HOVER = "var(--shadow-light) -10px -10px 18px 0px, var(--shadow-dark) 10px 10px 18px 0px";

export function SkillsSection() {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);
    const [floatReady, setFloatReady] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    // Start floating ~800 ms after the last card finishes entering
                    const lastDelay = skills[skills.length - 1].delay + 600;
                    setTimeout(() => setFloatReady(true), lastDelay);
                    io.disconnect();
                }
            },
            { threshold: 0.12 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <section
            id="skills"
            ref={ref}
            className="border-t border-black/8 flex flex-col justify-center py-20"
            style={{ minHeight: "100vh" }}
        >
            {/* ── Header ── */}
            <div
                className="mb-12"
                style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(20px)",
                    transition: "opacity 0.55s ease, transform 0.55s ease",
                }}
            >
                <p
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: "var(--muted-40)" }}
                >
                    Toolkit
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Skills &amp; Technologies
                </h2>
            </div>

            {/* ── Cards grid ── */}
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {skills.map((skill, i) => (
                    <SkillCard
                        key={skill.name}
                        skill={skill}
                        visible={visible}
                        floatReady={floatReady}
                        floatDuration={floatDurations[i]}
                        floatDelay={floatDelays[i]}
                    />
                ))}
            </div>
        </section>
    );
}

/* ── Individual animated card ────────────────────────────────────── */
function SkillCard({
    skill,
    visible,
    floatReady,
    floatDuration,
    floatDelay,
}: {
    skill: (typeof skills)[number];
    visible: boolean;
    floatReady: boolean;
    floatDuration: number;
    floatDelay: number;
}) {
    const [hovered, setHovered] = useState(false);

    const enterStyle: React.CSSProperties = {
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(32px) scale(0.96)",
        transition: `opacity 0.6s cubic-bezier(0.22,0.68,0,1.2) ${skill.delay}ms,
                 transform 0.6s cubic-bezier(0.22,0.68,0,1.2) ${skill.delay}ms`,
    };

    const floatStyle: React.CSSProperties = floatReady && !hovered
        ? {
            animation: `skillFloat ${floatDuration}s ease-in-out ${floatDelay}s infinite`,
        }
        : {};

    const hoverStyle: React.CSSProperties = hovered
        ? { transform: "translateY(-8px) scale(1.03)", transition: "transform 0.25s ease, box-shadow 0.25s ease" }
        : { transition: "transform 0.4s ease, box-shadow 0.4s ease" };

    return (
        <div style={enterStyle}>
            <div
                className="group rounded-2xl p-6 flex flex-col gap-3 cursor-default select-none"
                style={{
                    background: "var(--background)",
                    boxShadow: hovered ? NEU_HOVER : NEU,
                    ...(!floatReady || hovered ? {} : floatStyle),
                    ...(floatReady ? hoverStyle : {}),
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* Category label */}
                <span
                    className="text-[10px] font-semibold uppercase tracking-widest"
                    style={{ color: "var(--muted-38)" }}
                >
                    {skill.category}
                </span>

                {/* Skill name */}
                <span
                    className="text-base font-bold leading-snug"
                    style={{ color: "var(--foreground)" }}
                >
                    {skill.name}
                </span>

                {/* Bottom decorative line — grows on hover */}
                <div
                    className="mt-auto h-0.5 rounded-full"
                    style={{
                        background: "var(--muted-12)",
                        width: hovered ? "100%" : "30%",
                        transition: "width 0.4s cubic-bezier(0.22,0.68,0,1.2)",
                    }}
                />
            </div>
        </div>
    );
}
