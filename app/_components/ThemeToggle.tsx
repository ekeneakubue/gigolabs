"use client";

import { useEffect, useState } from "react";

const neuSm =
    "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuSmDark =
    "rgba(255,255,255,0.06) -3px -3px 6px 0px, rgba(0,0,0,0.4) 3px 3px 6px 0px";

export function ThemeToggle() {
    const [dark, setDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    /* Persist preference */
    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const isDark = saved === "dark" || (!saved && prefersDark);
        setDark(isDark);
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        const root = document.documentElement;
        if (dark) {
            root.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [dark, mounted]);

    if (!mounted) {
        /* Avoid flash — render placeholder with same dimensions */
        return <div style={{ width: 36, height: 36 }} />;
    }

    return (
        <button
            id="theme-toggle"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setDark((d) => !d)}
            style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                background: "var(--background)",
                color: "var(--foreground)",
                boxShadow: dark ? neuSmDark : neuSm,
                display: "grid",
                placeItems: "center",
                transition: "box-shadow 0.3s ease, transform 0.15s ease",
            }}
            onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)")
            }
            onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)")
            }
        >
            <span
                key={dark ? "moon" : "sun"}
                style={{
                    display: "block",
                    animation: "theme-icon-pop 0.35s cubic-bezier(0.22,0.68,0,1.4) both",
                }}
            >
                {dark ? <MoonIcon /> : <SunIcon />}
            </span>
        </button>
    );
}

/* ── Icons ────────────────────────────────────────────────────────── */
function SunIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width={16}
            height={16}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
        >
            <circle cx="12" cy="12" r="4" />
            <line x1="12" y1="2" x2="12" y2="5" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
            <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
            <line x1="2" y1="12" x2="5" y2="12" />
            <line x1="19" y1="12" x2="22" y2="12" />
            <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
            <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
        </svg>
    );
}

function MoonIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width={16}
            height={16}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
    );
}
