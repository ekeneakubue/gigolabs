"use client";

import { User, Lock, Mail, ShieldCheck, Key, Save, CheckCircle, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";

const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default function AdminProfilePage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await fetch("/api/admin/profile");
            const data = await res.json();
            if (data && data.username) {
                setUsername(data.username);
            }
        } catch (err) {
            console.error("Failed to fetch profile:", err);
        }
    };

    const handleSync = async () => {
        if (!username || !password) {
            setStatus({ type: 'error', msg: 'Username and password are required' });
            return;
        }

        setLoading(true);
        setStatus(null);

        const formData = new FormData();
        formData.append("username", username);
        formData.append("password", password);

        try {
            const res = await fetch("/api/admin/profile", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (res.ok) {
                setStatus({ type: 'success', msg: 'Credentials synchronized successfully!' });
                setPassword(""); // Clear password after sync
            } else {
                setStatus({ type: 'error', msg: data.error || 'Sync failed' });
            }
        } catch (err) {
            setStatus({ type: 'error', msg: 'Server error occurred' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8 max-w-4xl animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Admin Profile</h1>
                    <p className="text-[var(--muted-70)] mt-1">Manage your administrative credentials and security.</p>
                </div>
                <button
                    onClick={handleSync}
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold transition hover:scale-[1.02] active:scale-95 shadow-xl disabled:opacity-50 disabled:scale-100"
                >
                    {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                    {loading ? "Syncing..." : "Sync Credentials"}
                </button>
            </div>

            {status && (
                <div className={`p-4 rounded-2xl flex items-center gap-3 animate-fade-up ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}>
                    {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span className="text-sm font-bold">{status.msg}</span>
                </div>
            )}

            <div className="grid md:grid-cols-12 gap-8">
                {/* Profile Card */}
                <div
                    className="md:col-span-12 rounded-[2.5rem] p-10 space-y-10"
                    style={{ background: "var(--background)", boxShadow: neu }}
                >
                    <div className="flex items-center gap-6">
                        <div className="h-20 w-20 rounded-[1.5rem] bg-blue-600 flex items-center justify-center text-white" style={{ boxShadow: neuSm }}>
                            <User size={40} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Ekene Akubue</h3>
                            <p className="text-xs font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                                <ShieldCheck size={12} />
                                Verified System Administrator
                            </p>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Admin Filename / Email</label>
                            <div className="relative group">
                                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted-30)] group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="e.g. hello@ekene.me"
                                    className="w-full pl-11 pr-4 py-4 rounded-2xl outline-none text-sm transition-all"
                                    style={{ background: "var(--background)", boxShadow: neuInset }}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Update Password</label>
                            <div className="relative group">
                                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted-30)] group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter secure password"
                                    className="w-full pl-11 pr-12 py-4 rounded-2xl outline-none text-sm transition-all"
                                    style={{ background: "var(--background)", boxShadow: neuInset }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted-30)] hover:text-blue-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-black/5 flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-purple-50 text-purple-600" style={{ boxShadow: neuSm }}>
                            <Key size={18} />
                        </div>
                        <div className="flex-grow">
                            <p className="text-sm font-bold">Two-Factor Authentication</p>
                            <p className="text-[10px] text-[var(--muted-45)] font-bold uppercase tracking-widest">Enhanced security ready for config</p>
                        </div>
                        <button className="text-xs font-bold text-blue-600 hover:underline px-4 py-2 rounded-xl" style={{ boxShadow: neuSm }}>Manage</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
