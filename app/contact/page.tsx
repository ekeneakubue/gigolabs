"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Send,
    Mail,
    MessageSquare,
    Github,
    Twitter,
    Linkedin,
    ArrowLeft,
    CheckCircle2,
    Instagram,
    MessageCircle as Whatsapp
} from "lucide-react";

const neu = "rgba(255,255,255,0.55) -8px -8px 16px 0px, rgba(94,104,121,0.3) 8px 8px 16px 0px";
const neuSm = "rgba(255,255,255,0.55) -4px -4px 8px 0px, rgba(94,104,121,0.25) 4px 4px 8px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -4px -4px 8px 0px, inset rgba(94,104,121,0.25) 4px 4px 8px 0px";

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("sending");

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                setStatus("success");
            } else {
                throw new Error("Failed to send");
            }
        } catch (err) {
            console.error("Contact error:", err);
            setStatus("idle");
            alert("Failed to send message. Please try again.");
        }
    };

    return (
        <div className="h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)] font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">

            {/* ── Navigation ── */}
            <nav className="mx-auto w-full max-w-6xl px-6 py-6 flex items-center justify-between shrink-0">
                <Link
                    href="/"
                    className="group flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95"
                    style={{ background: "var(--background)", boxShadow: neuSm }}
                >
                    <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                    Back to Portfolio
                </Link>
                <div className="flex gap-4">
                    {[
                        { icon: Linkedin, href: "https://www.linkedin.com/in/ekeneakubue/" },
                        { icon: Whatsapp, href: "https://wa.me/08032744865" },
                        { icon: Instagram, href: "https://www.instagram.com/ekeneakubue/" },
                        { icon: Github, href: "https://github.com/ekeneakubue" }
                    ].map((social, i) => (
                        <a
                            key={i}
                            href={social.href}
                            className="p-3 rounded-xl transition-all hover:scale-110 hover:text-blue-600 active:scale-90"
                            style={{ background: "var(--background)", boxShadow: neuSm }}
                        >
                            <social.icon size={18} />
                        </a>
                    ))}
                </div>
            </nav>

            <main className="mx-auto w-full max-w-6xl px-6 flex-grow flex items-center justify-center py-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">

                    {/* ── Left Side: Copy & Info ── */}
                    <div className="space-y-8 lg:space-y-10">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2.5">
                                <span className="rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-blue-600" style={{ boxShadow: neuInset, background: 'var(--background)' }}>
                                    Reach Out
                                </span>
                            </div>
                            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight leading-[1.1]" style={{ fontFamily: 'var(--font-google-sans)' }}>
                                Let's build <br />
                                <span className="text-blue-600">the next big</span>
                                <br /> thing together.
                            </h1>
                            <p className="text-base text-[var(--muted-70)] max-w-sm leading-relaxed">
                                Have a specific project in mind? I'm always open to new connections and interesting collaborations.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="p-5 rounded-[2rem] space-y-2" style={{ background: "var(--background)", boxShadow: neuSm }}>
                                <div className="p-2.5 w-fit rounded-lg bg-blue-50 text-blue-600">
                                    <Mail size={16} />
                                </div>
                                <h3 className="text-sm font-bold">Email</h3>
                                <p className="text-xs text-[var(--muted-60)]">ekeneakubue@gmail.com</p>
                            </div>
                            <div className="p-5 rounded-[2rem] space-y-2" style={{ background: "var(--background)", boxShadow: neuSm }}>
                                <div className="p-2.5 w-fit rounded-lg bg-purple-50 text-purple-600">
                                    <MessageSquare size={16} />
                                </div>
                                <h3 className="text-sm font-bold">Location</h3>
                                <p className="text-xs text-[var(--muted-60)]">Enugu, Nigeria</p>
                            </div>
                        </div>
                    </div>

                    {/* ── Right Side: Interaction Block ── */}
                    <div
                        className="rounded-[2.5rem] p-6 lg:p-10 relative overflow-hidden"
                        style={{ background: "var(--background)", boxShadow: neu }}
                    >
                        {status === "success" ? (
                            <div className="py-12 flex flex-col items-center text-center space-y-4 animate-in fade-in zoom-in duration-500">
                                <div className="p-5 rounded-full bg-emerald-50 text-emerald-500 mb-2" style={{ boxShadow: neuSm }}>
                                    <CheckCircle2 size={36} />
                                </div>
                                <h2 className="text-2xl font-bold uppercase tracking-tight">Signal Received!</h2>
                                <p className="text-sm text-[var(--muted-70)] max-w-[240px]">
                                    I'll get back to you faster than a Next.js build.
                                </p>
                                <button
                                    onClick={() => setStatus("idle")}
                                    className="mt-4 text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-widest"
                                >
                                    Send another
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-2">Name</label>
                                        <input
                                            name="name"
                                            type="text"
                                            required
                                            placeholder="Full Name"
                                            className="w-full px-5 py-3.5 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/20"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-2">Email</label>
                                        <input
                                            name="email"
                                            type="email"
                                            required
                                            placeholder="john@example.com"
                                            className="w-full px-5 py-3.5 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/20"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-2">Message</label>
                                        <textarea
                                            name="message"
                                            required
                                            rows={3}
                                            placeholder="Your thoughts..."
                                            className="w-full px-5 py-3.5 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/20 resize-none"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === "sending"}
                                    className="group w-full relative h-14 flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-blue-600 font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 shadow-xl"
                                >
                                    {status === "sending" ? (
                                        <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <span className="text-base uppercase tracking-widest">Transmit</span>
                                            <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </main>

            {/* Decorative Background Glows */}
            <div className="fixed -bottom-24 -left-24 h-96 w-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="fixed -top-24 -right-24 h-96 w-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
        </div>
    );
}
