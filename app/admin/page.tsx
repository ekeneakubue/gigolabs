"use client";

import {
    Briefcase,
    Wrench,
    Eye,
    TrendingUp,
    Plus,
    ArrowRight
} from "lucide-react";
import Link from "next/link";

const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default function AdminDashboard() {
    const stats = [
        { label: "Total Projects", value: "3", icon: Briefcase, color: "text-blue-500", trend: "+1 this month" },
        { label: "Total Skills", value: "22", icon: Wrench, color: "text-purple-500", trend: "Up to date" },
        { label: "Profile Views", value: "1.2k", icon: Eye, color: "text-emerald-500", trend: "+12% vs last week" },
        { label: "Conversion Rate", value: "4.8%", icon: TrendingUp, color: "text-orange-500", trend: "+0.5% growth" },
    ];

    return (
        <div className="space-y-10 max-w-6xl">
            {/* Welcome Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome back, Ekene</h1>
                <p className="text-[var(--muted-70)] mt-1">Here's an overview of your portfolio performance and content.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-3xl p-6 space-y-4"
                        style={{ background: "var(--background)", boxShadow: neu }}
                    >
                        <div className="flex justify-between items-start">
                            <div
                                className="p-3 rounded-2xl"
                                style={{ background: "var(--background)", boxShadow: neuSm }}
                            >
                                <stat.icon size={20} className={stat.color} />
                            </div>
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-wider">
                                {stat.trend}
                            </span>
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-[var(--muted-45)] uppercase tracking-widest">{stat.label}</p>
                            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-8">
                {/* Recent Projects Card */}
                <div
                    className="rounded-[2.5rem] p-8 space-y-6 flex flex-col"
                    style={{ background: "var(--background)", boxShadow: neu }}
                >
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Manage Content</h2>
                        <Link
                            href="/admin/projects/new"
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold transition hover:scale-[1.03] active:scale-95 shadow-lg"
                        >
                            <Plus size={14} />
                            New Project
                        </Link>
                    </div>

                    <div className="space-y-4 overflow-hidden">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="flex items-center justify-between p-4 rounded-2xl"
                                style={{ background: "var(--background)", boxShadow: neuSm }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-xl bg-gray-200" />
                                    <div>
                                        <p className="text-sm font-bold">Project Game {item}</p>
                                        <p className="text-[10px] text-[var(--muted-45)] uppercase font-semibold">Updated 2 days ago</p>
                                    </div>
                                </div>
                                <button className="text-[var(--muted-45)] hover:text-blue-600 transition-transform hover:translate-x-1">
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/admin/projects"
                        className="mt-auto pt-6 text-sm font-bold text-blue-600 flex items-center gap-2 hover:translate-x-1 transition-transform"
                    >
                        Manage all projects
                        <ArrowRight size={14} />
                    </Link>
                </div>

                {/* System & Analytics */}
                <div className="space-y-6">
                    <div
                        className="rounded-[2rem] p-8 space-y-4"
                        style={{ background: "var(--background)", boxShadow: neu }}
                    >
                        <h2 className="text-xl font-bold">Technical Arsenal</h2>
                        <p className="text-sm text-[var(--muted-70)]">You have 22 skills categorized. Need to update your stack?</p>
                        <div className="flex flex-wrap gap-2 pt-2">
                            {["Next.js", "React", "TypeScript", "Tailwind"].map(s => (
                                <span key={s} className="px-3 py-1.5 rounded-full text-[10px] font-bold" style={{ boxShadow: neuSm, color: 'var(--muted-60)' }}>
                                    {s}
                                </span>
                            ))}
                            <Link href="/admin/skills" className="px-3 py-1.5 rounded-full text-[10px] font-bold text-blue-600" style={{ boxShadow: neuSm }}>
                                +18 more
                            </Link>
                        </div>
                    </div>

                    <div
                        className="rounded-[2rem] p-8 bg-black text-white space-y-4 shadow-2xl overflow-hidden relative"
                    >
                        <div className="relative z-10 space-y-4">
                            <h2 className="text-xl font-bold text-white">Cloud Sync Active</h2>
                            <p className="text-sm text-gray-400">All your portfolio changes are automatically synced to the Neon PostgreSQL database.</p>
                            <div className="flex items-center gap-3 text-xs font-bold text-emerald-400">
                                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                                Database Online
                            </div>
                        </div>
                        <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-blue-600/20 rounded-full blur-3xl" />
                    </div>
                </div>
            </div>
        </div>
    );
}
