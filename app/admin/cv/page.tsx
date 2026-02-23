"use client";

import { FileText, Upload, Eye, Save, CheckCircle, AlertCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

interface CVData {
    id: string;
    fileUrl: string;
    version: string;
    updatedAt: string;
}

export default function AdminCVPage() {
    const [file, setFile] = useState<File | null>(null);
    const [currentCV, setCurrentCV] = useState<CVData | null>(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchCurrentCV();
    }, []);

    const fetchCurrentCV = async () => {
        try {
            const res = await fetch("/api/cv");
            const data = await res.json();
            if (data && !data.error) {
                setCurrentCV(data);
            }
        } catch (err) {
            console.error("Failed to fetch CV:", err);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setStatus(null);
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setStatus({ type: 'error', msg: 'Please select a file first' });
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("version", currentCV ? (parseFloat(currentCV.version) + 0.1).toFixed(1) : "1.0");

        try {
            const res = await fetch("/api/cv", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (res.ok) {
                setStatus({ type: 'success', msg: 'CV uploaded successfully!' });
                setCurrentCV(data);
                setFile(null);
            } else {
                setStatus({ type: 'error', msg: data.error || 'Upload failed' });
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
                    <h1 className="text-3xl font-bold tracking-tight">Curriculum Vitae</h1>
                    <p className="text-[var(--muted-70)] mt-1">Manage your professional resume and downloadable assets.</p>
                </div>
                <button
                    onClick={handleUpload}
                    disabled={loading || !file}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold transition hover:scale-[1.02] active:scale-95 shadow-xl disabled:opacity-50 disabled:scale-100"
                >
                    {loading ? (
                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Save size={18} />
                    )}
                    {loading ? "Saving..." : "Save Changes"}
                </button>
            </div>

            {status && (
                <div className={`p-4 rounded-2xl flex items-center gap-3 animate-fade-up ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}>
                    {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span className="text-sm font-bold">{status.msg}</span>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
                {/* Upload Section */}
                <div
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-[2.5rem] p-10 flex flex-col items-center justify-center border-2 border-dashed border-black/5 space-y-4 text-center group cursor-pointer hover:border-blue-500/30 transition-colors relative h-[300px]"
                    style={{ background: "var(--background)", boxShadow: neu }}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf"
                    />
                    <div className="p-6 rounded-full bg-blue-50 text-blue-600 transition group-hover:scale-110" style={{ boxShadow: neuSm }}>
                        <Upload size={32} />
                    </div>
                    <div className="space-y-1">
                        <p className="font-bold">{file ? file.name : "Upload New CV"}</p>
                        <p className="text-xs text-[var(--muted-45)] uppercase tracking-widest font-bold">
                            {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "PDF, max 5MB"}
                        </p>
                    </div>
                    {file && (
                        <div className="absolute top-4 right-4 text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            Selected
                        </div>
                    )}
                </div>

                {/* Preview/Active Section */}
                <div
                    className="rounded-[2.5rem] p-10 space-y-6 flex flex-col justify-center h-[300px]"
                    style={{ background: "var(--background)", boxShadow: neu }}
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-gray-100 text-[var(--foreground)]" style={{ boxShadow: neuSm }}>
                            <FileText size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-bold">Current Active CV</p>
                            <p className="text-xs text-[var(--muted-45)] uppercase font-bold">
                                {currentCV ? `Version ${currentCV.version} • ${new Date(currentCV.updatedAt).toLocaleDateString()}` : "No active CV"}
                            </p>
                        </div>
                    </div>
                    <a
                        href={currentCV?.fileUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all ${!currentCV ? "opacity-30 pointer-events-none" : "hover:scale-[1.02] active:scale-95"
                            }`}
                        style={{ boxShadow: neuSm }}
                    >
                        <Eye size={18} />
                        Live Preview
                    </a>
                </div>
            </div>
        </div>
    );
}
