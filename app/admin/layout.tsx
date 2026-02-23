"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Briefcase,
    Wrench,
    FileText,
    User,
    Settings,
    LogOut,
    ExternalLink,
    ChevronRight
} from "lucide-react";
import { cn } from "../_lib/utils";
import { ThemeToggle } from "../_components/ThemeToggle";

const sidebarLinks = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/projects", label: "Projects", icon: Briefcase },
    { href: "/admin/skills", label: "Skills", icon: Wrench },
    { href: "/admin/cv", label: "Update CV", icon: FileText },
    { href: "/admin/profile", label: "Admin", icon: User },
    { href: "/admin/settings", label: "Settings", icon: Settings },
];

const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="flex h-screen bg-[var(--background)] text-[var(--foreground)] font-sans">
            {/* Sidebar */}
            <aside
                className="w-72 flex flex-col p-6 space-y-8"
                style={{ borderRight: "1px solid rgba(0,0,0,0.05)" }}
            >
                <div className="flex items-center gap-3 px-2">
                    <div
                        className="grid h-10 w-10 place-items-center rounded-xl"
                        style={{
                            background: "var(--background)",
                            boxShadow: neuSm,
                        }}
                    >
                        <span className="font-mono text-base font-bold tracking-tighter text-[var(--foreground)]">EA</span>
                    </div>
                    <div>
                        <h1 className="text-sm font-bold">Admin Console</h1>
                        <p className="text-[10px] text-[var(--muted-45)] uppercase tracking-wider font-semibold">Portfolio Manager</p>
                    </div>
                </div>

                <nav className="flex-grow space-y-2">
                    {sidebarLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200",
                                    isActive
                                        ? "text-blue-600"
                                        : "text-[var(--muted-60)] hover:text-[var(--foreground)]"
                                )}
                                style={{
                                    boxShadow: isActive ? neuInset : "none",
                                    background: isActive ? "var(--background)" : "transparent",
                                }}
                            >
                                <Icon size={18} />
                                {link.label}
                                {isActive && <ChevronRight size={14} className="ml-auto" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="pt-6 space-y-2" style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}>
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-[var(--muted-60)] hover:text-[var(--foreground)] transition-all"
                    >
                        <ExternalLink size={18} />
                        View Site
                    </Link>
                    <button
                        onClick={async () => {
                            await fetch("/api/auth/logout", { method: "POST" });
                            window.location.href = "/login";
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all text-left"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-16 flex items-center justify-between px-10 shrink-0">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted-45)] uppercase tracking-widest">
                        <span>Admin</span>
                        <ChevronRight size={12} />
                        <span className="text-[var(--foreground)]">{pathname.split("/").pop() || "Dashboard"}</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <div
                            className="h-10 w-10 rounded-full flex items-center justify-center font-bold text-xs"
                            style={{ background: "var(--background)", boxShadow: neuSm }}
                        >
                            EK
                        </div>
                    </div>
                </header>

                {/* Scrollable area */}
                <div className="flex-grow overflow-y-auto p-10 bg-[var(--background)]">
                    {children}
                </div>
            </main>
        </div>
    );
}
