"use client";

import { useState } from "react";
import { Lock, User, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (res.ok) {
                router.push("/admin");
                router.refresh();
            } else {
                setError(data.error || "Login failed");
                setLoading(false);
            }
        } catch (err) {
            setError("A server error occurred. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)] flex items-center justify-center p-6 font-sans">
            <div className="w-full max-w-sm space-y-6 animate-fade-in">

                {/* Logo/Header */}
                <div className="flex flex-col items-center gap-3">
                    <div
                        className="grid h-14 w-14 place-items-center rounded-2xl"
                        style={{
                            background: "var(--background)",
                            boxShadow: neuSm,
                        }}
                    >
                        <ShieldCheck size={28} className="text-blue-600" />
                    </div>
                    <div className="text-center">
                        <h1 className="text-xl font-bold tracking-tight">Admin Console</h1>
                        <p className="text-[10px] text-[var(--muted-45)] mt-0.5 font-medium italic uppercase tracking-wider">Restricted Access</p>
                    </div>
                </div>

                {/* Login Card */}
                <div
                    className="rounded-[2.5rem] p-8 space-y-6"
                    style={{ background: "var(--background)", boxShadow: neu }}
                >
                    {error && (
                        <div className="p-3 rounded-xl bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 animate-shake">
                            <AlertCircle size={14} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Username</label>
                                <div className="relative group">
                                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted-30)] group-focus-within:text-blue-500 transition-colors" />
                                    <input
                                        type="text"
                                        required
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm outline-none transition-all"
                                        style={{ background: "var(--background)", boxShadow: neuInset }}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Password</label>
                                <div className="relative group">
                                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted-30)] group-focus-within:text-blue-500 transition-colors" />
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm outline-none transition-all"
                                        style={{ background: "var(--background)", boxShadow: neuInset }}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--foreground)] py-4 text-xs font-bold text-[var(--background)] transition hover:opacity-95 active:scale-[0.98] disabled:opacity-70 uppercase tracking-widest"
                        >
                            {loading ? (
                                <div className="h-4 w-4 border-2 border-[var(--background)] border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    Authenticate
                                    <ArrowRight size={14} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="pt-1 text-center">
                        <Link href="/" className="text-[10px] font-bold text-[var(--muted-45)] uppercase tracking-tight hover:text-blue-600 transition-colors">
                            Return to public site
                        </Link>
                    </div>
                </div>

                {/* Footer info */}
                <p className="text-center text-[9px] text-[var(--muted-30)] uppercase tracking-[0.3em] font-bold">
                    © {new Date().getFullYear()} Ekene Portfolio · Secure
                </p>
            </div>
        </div>
    );
}
