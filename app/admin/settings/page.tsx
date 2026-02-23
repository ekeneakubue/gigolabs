"use client";

import {
    User,
    Shield,
    Globe,
    Share2,
    Save,
    Bell,
    Moon,
    Database,
    Camera,
    Mail,
    Lock,
    Cloud,
    Loader2,
    CheckCircle,
    AlertCircle
} from "lucide-react";
import { useState, useEffect } from "react";

const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default function AdminSettingsPage() {
    const [activeTab, setActiveTab] = useState("profile");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

    // Settings State
    const [settings, setSettings] = useState({
        fullName: "",
        jobTitle: "",
        bio: "",
        avatarUrl: "/images/me.jpg",
        email: "",
        github: "",
        linkedin: "",
        twitter: "",
        instagram: "",
        whatsapp: "",
        enableNotifications: true
    });

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch("/api/admin/settings");
            const data = await res.json();
            if (data && !data.error) {
                setSettings({
                    fullName: data.fullName || "",
                    jobTitle: data.jobTitle || "",
                    bio: data.bio || "",
                    avatarUrl: data.avatarUrl || "/images/me.jpg",
                    email: data.email || "",
                    github: data.github || "",
                    linkedin: data.linkedin || "",
                    twitter: data.twitter || "",
                    instagram: data.instagram || "",
                    whatsapp: data.whatsapp || "",
                    enableNotifications: data.enableNotifications ?? true
                });
            }
        } catch (err) {
            console.error("Failed to fetch settings:", err);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        setStatus(null);

        try {
            const res = await fetch("/api/admin/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(settings)
            });

            if (res.ok) {
                setStatus({ type: 'success', msg: 'System settings synchronized successfully!' });
            } else {
                const data = await res.json();
                setStatus({ type: 'error', msg: data.error || 'Failed to save settings' });
            }
        } catch (err) {
            setStatus({ type: 'error', msg: 'Server error occurred' });
        } finally {
            setLoading(false);
        }
    };

    const tabs = [
        { id: "profile", label: "Profile", icon: User },
        { id: "security", label: "Security", icon: Shield },
        { id: "site", label: "Architecture", icon: Globe },
        { id: "socials", label: "Social", icon: Share2 },
    ];

    return (
        <div className="space-y-10 max-w-5xl animate-fade-in pb-20">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
                    <p className="text-[var(--muted-70)] mt-1 text-sm font-medium">Fine-tune your portfolio experience and infrastructure.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold transition-all hover:scale-[1.03] active:scale-95 shadow-xl group disabled:opacity-50"
                >
                    {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} className="transition-transform group-hover:scale-110" />}
                    {loading ? "Syncing..." : "Synchronize Changes"}
                </button>
            </div>

            {status && (
                <div className={`p-4 rounded-2xl flex items-center gap-3 animate-fade-up ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}>
                    {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span className="text-sm font-bold">{status.msg}</span>
                </div>
            )}

            <div className="grid lg:grid-cols-12 gap-10">

                {/* Navigation Sidebar */}
                <aside className="lg:col-span-3">
                    <div
                        className="rounded-[2.5rem] p-3 space-y-1"
                        style={{ background: "var(--background)", boxShadow: neu }}
                    >
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === tab.id
                                    ? "text-blue-600"
                                    : "text-[var(--muted-45)] hover:text-[var(--foreground)]"
                                    }`}
                                style={{
                                    boxShadow: activeTab === tab.id ? neuInset : "none",
                                    background: activeTab === tab.id ? "var(--background)" : "transparent"
                                }}
                            >
                                <tab.icon size={18} />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="mt-6 p-6 rounded-[2rem] bg-black text-white space-y-4">
                        <div className="flex items-center gap-3 text-xs font-bold text-emerald-400">
                            <Cloud size={14} />
                            Cloud Sync Active
                        </div>
                        <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                            Settings are stored in the Neon database and cached using Next.js on-demand revalidation.
                        </p>
                    </div>
                </aside>

                {/* Settings Content area */}
                <main className="lg:col-span-9">
                    <div
                        className="rounded-[3rem] p-8 md:p-12 space-y-12"
                        style={{ background: "var(--background)", boxShadow: neu }}
                    >
                        {activeTab === "profile" && (
                            <div className="space-y-10 animate-fade-in">
                                <div className="flex flex-col md:flex-row gap-10 items-start">
                                    <div className="relative group">
                                        <div
                                            className="h-32 w-32 rounded-[2.5rem] bg-gray-100 overflow-hidden"
                                            style={{ boxShadow: neuSm }}
                                        >
                                            <img src={settings.avatarUrl} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                                        </div>
                                        <button className="absolute -bottom-2 -right-2 p-3 rounded-xl bg-white text-blue-600 shadow-lg border border-black/5 transition hover:scale-110 active:scale-95">
                                            <Camera size={18} />
                                        </button>
                                    </div>
                                    <div className="space-y-2 flex-grow">
                                        <h3 className="text-xl font-bold">Identity Profile</h3>
                                        <p className="text-sm text-[var(--muted-45)] font-medium">This info is used throughout the portfolio headers and SEO metadata.</p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Full Name</label>
                                        <input
                                            value={settings.fullName}
                                            onChange={(e) => setSettings({ ...settings, fullName: e.target.value })}
                                            placeholder="Ekene Akubue"
                                            className="w-full px-6 py-4 rounded-2xl outline-none"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Job Title</label>
                                        <input
                                            value={settings.jobTitle}
                                            onChange={(e) => setSettings({ ...settings, jobTitle: e.target.value })}
                                            placeholder="Frontend Engineer"
                                            className="w-full px-6 py-4 rounded-2xl outline-none"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Headline Bio</label>
                                        <textarea
                                            rows={3}
                                            value={settings.bio}
                                            onChange={(e) => setSettings({ ...settings, bio: e.target.value })}
                                            placeholder="I partner with founders and teams to turn ideas into polished..."
                                            className="w-full px-6 py-4 rounded-2xl outline-none resize-none"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "security" && (
                            <div className="space-y-10 animate-fade-in">
                                <h3 className="text-xl font-bold">Access & Security</h3>
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between p-6 rounded-2xl border border-black/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 rounded-xl scale-95" style={{ boxShadow: neuSm }}><Lock size={20} className="text-blue-600" /></div>
                                            <div>
                                                <p className="text-sm font-bold">Password Protection</p>
                                                <p className="text-xs text-[var(--muted-45)] font-medium">Last changed recently</p>
                                            </div>
                                        </div>
                                        <button className="text-xs font-bold text-blue-600 hover:underline">Revise Access</button>
                                    </div>

                                    <div className="flex items-center justify-between p-6 rounded-2xl border border-black/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 rounded-xl scale-95" style={{ boxShadow: neuSm }}><Shield size={20} className="text-purple-600" /></div>
                                            <div>
                                                <p className="text-sm font-bold">Two-Factor Authentication</p>
                                                <p className="text-xs text-[var(--muted-45)] font-medium">Secured via email</p>
                                            </div>
                                        </div>
                                        <div className="h-6 w-11 rounded-full bg-emerald-500 relative cursor-pointer shadow-inner">
                                            <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white transition-all shadow-md" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "site" && (
                            <div className="space-y-10 animate-fade-in">
                                <h3 className="text-xl font-bold">Architecture Config</h3>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-4 p-8 rounded-3xl" style={{ boxShadow: neuSm }}>
                                        <div className="flex items-center gap-3">
                                            <Database size={18} className="text-blue-600" />
                                            <h4 className="font-bold text-sm">Database Sync</h4>
                                        </div>
                                        <p className="text-xs text-[var(--muted-45)] leading-relaxed">Direct connection to Neon.tech PostgreSQL instance.</p>
                                        <button className="text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:translate-x-1 transition-transform">Run Diagnostics</button>
                                    </div>
                                    <div className="space-y-4 p-8 rounded-3xl" style={{ boxShadow: neuSm }}>
                                        <div className="flex items-center gap-3">
                                            <Bell size={18} className="text-orange-500" />
                                            <h4 className="font-bold text-sm">Contact Leads</h4>
                                        </div>
                                        <p className="text-xs text-[var(--muted-45)] leading-relaxed">Notify me instantly via email when a signal is transmitted.</p>
                                        <div
                                            onClick={() => setSettings({ ...settings, enableNotifications: !settings.enableNotifications })}
                                            className={`h-6 w-11 rounded-full relative cursor-pointer transition-colors ${settings.enableNotifications ? "bg-emerald-500" : "bg-gray-200"}`}
                                        >
                                            <div className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${settings.enableNotifications ? "right-1" : "left-1"}`} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "socials" && (
                            <div className="space-y-10 animate-fade-in">
                                <h3 className="text-xl font-bold">Social Matrix</h3>
                                <div className="space-y-6">
                                    {[
                                        { key: "github", label: "GitHub" },
                                        { key: "linkedin", label: "LinkedIn" },
                                        { key: "twitter", label: "Twitter" },
                                        { key: "instagram", label: "Instagram" },
                                        { key: "whatsapp", label: "WhatsApp" }
                                    ].map(s => (
                                        <div key={s.key} className="flex items-center gap-6">
                                            <div className="w-24 text-xs font-bold text-[var(--muted-45)] uppercase tracking-widest">{s.label}</div>
                                            <input
                                                value={(settings as any)[s.key]}
                                                onChange={(e) => setSettings({ ...settings, [s.key]: e.target.value })}
                                                placeholder={`https://${s.key}.com/your-profile`}
                                                className="flex-grow px-5 py-3 rounded-xl text-sm outline-none"
                                                style={{ background: "var(--background)", boxShadow: neuInset }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
