"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, ExternalLink, Search, Filter, X, Loader2, Image as ImageIcon } from "lucide-react";

const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: "",
        role: "",
        description: "",
        longDescription: "",
        mainImage: "",
        stack: "",
        tags: "",
        images: [] as string[],
        liveLink: "",
        codeLink: ""
    });

    const [uploadingMain, setUploadingMain] = useState(false);
    const [uploadingSub, setUploadingSub] = useState(false);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await fetch("/api/projects");
            const data = await res.json();
            setProjects(data);
        } catch (err) {
            console.error("Failed to fetch projects:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (file: File, isMain: boolean) => {
        const setUploading = isMain ? setUploadingMain : setUploadingSub;
        setUploading(true);

        const uploadData = new FormData();
        uploadData.append("file", file);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: uploadData,
            });
            const data = await res.json();

            if (data.url) {
                if (isMain) {
                    setFormData(prev => ({ ...prev, mainImage: data.url }));
                } else {
                    setFormData(prev => ({ ...prev, images: [...prev.images, data.url] }));
                }
            }
        } catch (err) {
            console.error("Upload failed:", err);
        } finally {
            setUploading(false);
        }
    };

    const handleEdit = (project: any) => {
        setEditingId(project.id);
        setFormData({
            title: project.title,
            role: project.role,
            description: project.description,
            longDescription: project.longDescription,
            mainImage: project.mainImage,
            stack: project.stack.join(", "),
            tags: project.tags.join(", "),
            images: project.images || [],
            liveLink: project.liveLink || "",
            codeLink: project.codeLink || ""
        });
        setIsModalOpen(true);
    };

    const handleDeleteProject = async (id: string) => {
        if (!confirm("Are you sure you want to delete this project?")) return;

        try {
            const res = await fetch(`/api/projects/${id}`, {
                method: "DELETE",
            });

            if (res.ok) {
                await fetchProjects();
            }
        } catch (err) {
            console.error("Failed to delete project:", err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        const projectData = {
            ...formData,
            stack: formData.stack.split(",").map(s => s.trim()).filter(Boolean),
            tags: formData.tags.split(",").map(t => t.trim()).filter(Boolean),
        };

        try {
            const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
            const method = editingId ? "PATCH" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(projectData),
            });

            if (res.ok) {
                await fetchProjects();
                closeModal();
            }
        } catch (err) {
            console.error("Failed to save project:", err);
        } finally {
            setSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingId(null);
        setFormData({
            title: "",
            role: "",
            description: "",
            longDescription: "",
            mainImage: "",
            stack: "",
            tags: "",
            images: [],
            liveLink: "",
            codeLink: ""
        });
    };

    return (
        <div className="space-y-8 max-w-6xl animate-fade-in relative">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                    <p className="text-[var(--muted-70)] mt-1 font-medium">Manage your portfolio artifacts and case studies.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold transition hover:scale-[1.02] active:scale-95 shadow-xl"
                >
                    <Plus size={18} />
                    Create New Project
                </button>
            </div>

            {/* Filters/Search Area */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted-45)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        className="w-full pl-12 pr-4 py-3 rounded-2xl outline-none transition-all"
                        style={{ background: "var(--background)", boxShadow: neuInset }}
                    />
                </div>
                <button
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-[var(--muted-60)] group transition-colors hover:text-[var(--foreground)]"
                    style={{ background: "var(--background)", boxShadow: neuSm }}
                >
                    <Filter size={18} className="transition-transform group-hover:rotate-12" />
                    Filter
                </button>
            </div>

            {/* Projects Table/Grid */}
            <div
                className="rounded-[2.5rem] overflow-hidden p-2 min-h-[400px]"
                style={{ background: "var(--background)", boxShadow: neu }}
            >
                <table className="w-full text-left border-separate border-spacing-2">
                    <thead>
                        <tr className="text-[var(--muted-45)] uppercase text-[10px] font-bold tracking-widest">
                            <th className="px-6 py-4">Project</th>
                            <th className="px-6 py-4">Tech Stack</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="space-y-2">
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-20 text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <Loader2 className="animate-spin text-blue-600" size={32} />
                                        <span className="text-xs font-bold text-[var(--muted-45)] uppercase tracking-widest">Compiling Assets...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : projects.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-20 text-center text-[var(--muted-45)] font-medium italic">
                                    No projects found. Build something amazing!
                                </td>
                            </tr>
                        ) : (
                            projects.map((project) => (
                                <tr
                                    key={project.id}
                                    className="group transition-all duration-200"
                                >
                                    <td className="px-6 py-4 rounded-l-2xl" style={{ background: "var(--background)", boxShadow: "0 1px 0 rgba(0,0,0,0.02)" }}>
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-xl bg-gray-100 overflow-hidden relative border border-white/20 shadow-inner flex items-center justify-center">
                                                {project.mainImage ? (
                                                    <img src={project.mainImage} alt="" className="object-cover h-full w-full" />
                                                ) : (
                                                    <ImageIcon className="text-gray-300" size={20} />
                                                )}
                                            </div>
                                            <span className="font-bold text-sm">{project.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm" style={{ background: "var(--background)", boxShadow: "0 1px 0 rgba(0,0,0,0.02)" }}>
                                        <div className="flex flex-wrap gap-1">
                                            {project.stack.slice(0, 3).map((s: string) => (
                                                <span key={s} className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-white/50 text-gray-600" style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)" }}>{s}</span>
                                            ))}
                                            {project.stack.length > 3 && <span className="text-[9px] font-bold text-[var(--muted-45)]">+{project.stack.length - 3}</span>}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-[var(--muted-60)]" style={{ background: "var(--background)", boxShadow: "0 1px 0 rgba(0,0,0,0.02)" }}>
                                        {project.role}
                                    </td>
                                    <td className="px-6 py-4 text-[10px] font-bold text-[var(--muted-45)] uppercase tracking-wider" style={{ background: "var(--background)", boxShadow: "0 1px 0 rgba(0,0,0,0.02)" }}>
                                        {new Date(project.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-6 py-4 rounded-r-2xl text-right" style={{ background: "var(--background)", boxShadow: "0 1px 0 rgba(0,0,0,0.02)" }}>
                                        <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleEdit(project)}
                                                className="p-2.5 rounded-xl transition hover:text-blue-600 hover:scale-110 active:scale-95"
                                                style={{ background: "var(--background)", boxShadow: neuSm }}
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProject(project.id)}
                                                className="p-2.5 rounded-xl transition hover:text-red-500 hover:scale-110 active:scale-95"
                                                style={{ background: "var(--background)", boxShadow: neuSm }}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                            <Link
                                                href={`/projects/${project.id}`}
                                                target="_blank"
                                                className="p-2.5 rounded-xl transition hover:text-emerald-500 hover:scale-110 active:scale-95"
                                                style={{ background: "var(--background)", boxShadow: neuSm }}
                                            >
                                                <ExternalLink size={16} />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* CREATE PROJECT MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-white/10 backdrop-blur-md animate-in fade-in duration-300">
                    <div
                        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3rem] p-10 space-y-10 animate-in zoom-in-95 duration-300 relative hide-scrollbar"
                        style={{ background: "var(--background)", boxShadow: "0 20px 50px rgba(0,0,0,0.2), " + neu }}
                    >
                        <button
                            onClick={closeModal}
                            className="absolute top-8 right-8 p-2 rounded-xl text-[var(--muted-45)] hover:text-red-500 transition-colors z-10"
                        >
                            <X size={24} />
                        </button>

                        <div className="sticky top-0 bg-[var(--background)] pb-4 z-10 border-b border-black/5">
                            <h2 className="text-3xl font-bold">{editingId ? "Edit Project Artifact" : "New Project Artifact"}</h2>
                            <p className="text-sm text-[var(--muted-70)] font-medium mt-1">
                                {editingId ? "Update the details of your existing project." : "Populate the grid with detailed technical case studies."}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Left Column: Basic Info */}
                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600">Primary Identification</h3>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Project Name</label>
                                        <input
                                            required
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            className="w-full px-5 py-4 rounded-2xl outline-none text-sm font-semibold transition-all focus:text-blue-600"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                            placeholder="e.g. AI-Powered Analytics"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Role / Contribution</label>
                                        <input
                                            required
                                            value={formData.role}
                                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                            className="w-full px-5 py-4 rounded-2xl outline-none text-sm transition-all"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                            placeholder="e.g. Fullstack Engineer"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-600">Media Assets</h3>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Hero Image</label>
                                        <div className="relative group">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], true)}
                                                className="hidden"
                                                id="main-image-upload"
                                            />
                                            <label
                                                htmlFor="main-image-upload"
                                                className="flex flex-col items-center justify-center w-full h-40 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] active:scale-95 relative overflow-hidden"
                                                style={{ background: "var(--background)", boxShadow: neuInset }}
                                            >
                                                {uploadingMain ? (
                                                    <Loader2 className="animate-spin text-blue-600" size={24} />
                                                ) : formData.mainImage ? (
                                                    <>
                                                        <img src={formData.mainImage} alt="Hero" className="w-full h-full object-cover" />
                                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                            <Plus className="text-white" size={32} />
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="flex flex-col items-center gap-2 text-[var(--muted-45)]">
                                                        <ImageIcon size={32} />
                                                        <span className="text-[10px] font-bold uppercase tracking-wider">Upload Main Image</span>
                                                    </div>
                                                )}
                                            </label>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Project Gallery</label>
                                        <div className="grid grid-cols-4 gap-3">
                                            {formData.images.map((img, idx) => (
                                                <div key={idx} className="aspect-square rounded-xl overflow-hidden relative group shadow-sm border border-black/5">
                                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                                    <button
                                                        type="button"
                                                        onClick={() => setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                                                        className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            ))}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                multiple
                                                onChange={(e) => {
                                                    const files = Array.from(e.target.files || []);
                                                    files.forEach(file => handleFileUpload(file, false));
                                                }}
                                                className="hidden"
                                                id="sub-images-upload"
                                            />
                                            <label
                                                htmlFor="sub-images-upload"
                                                className="aspect-square flex items-center justify-center rounded-xl cursor-pointer transition-all hover:scale-105 active:scale-95 border-2 border-dashed border-gray-200 hover:border-blue-400 hover:bg-blue-50/10 text-gray-400 hover:text-blue-500"
                                            >
                                                {uploadingSub ? <Loader2 className="animate-spin" size={20} /> : <Plus size={24} />}
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-purple-600">Access & Deployment</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Live Deployment</label>
                                            <input
                                                value={formData.liveLink}
                                                onChange={(e) => setFormData({ ...formData, liveLink: e.target.value })}
                                                className="w-full px-5 py-4 rounded-2xl outline-none text-xs transition-all"
                                                style={{ background: "var(--background)", boxShadow: neuInset }}
                                                placeholder="https://..."
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Source Code</label>
                                            <input
                                                value={formData.codeLink}
                                                onChange={(e) => setFormData({ ...formData, codeLink: e.target.value })}
                                                className="w-full px-5 py-4 rounded-2xl outline-none text-xs transition-all"
                                                style={{ background: "var(--background)", boxShadow: neuInset }}
                                                placeholder="GitHub Repo..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Descriptions & Tech */}
                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-orange-600">Technical Context</h3>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Tech Stack (comma separated)</label>
                                        <input
                                            value={formData.stack}
                                            onChange={(e) => setFormData({ ...formData, stack: e.target.value })}
                                            className="w-full px-5 py-4 rounded-2xl outline-none text-sm transition-all"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                            placeholder="React, Next.js, PostgreSQL..."
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Meta Tags (comma separated)</label>
                                        <input
                                            value={formData.tags}
                                            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                            className="w-full px-5 py-4 rounded-2xl outline-none text-sm transition-all"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                            placeholder="Web App, Fintech, Mobile..."
                                        />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-600">Exposition</h3>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Executive Summary (Short)</label>
                                        <textarea
                                            required
                                            rows={2}
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full px-5 py-4 rounded-2xl outline-none text-sm transition-all resize-none font-medium text-[var(--muted-70)]"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                            placeholder="One-sentence impact statement..."
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] ml-1">Case Study (Full Exposition)</label>
                                        <textarea
                                            required
                                            rows={6}
                                            value={formData.longDescription}
                                            onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                                            className="w-full px-5 py-4 rounded-2xl outline-none text-sm transition-all resize-none leading-relaxed"
                                            style={{ background: "var(--background)", boxShadow: neuInset }}
                                            placeholder="Detailed breakdown of the problem, solution, and technical implementation..."
                                        />
                                    </div>
                                </div>

                                <div className="pt-6 flex justify-end gap-4 border-t border-black/5">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="px-8 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)] transition hover:text-red-500"
                                    >
                                        Discard
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={submitting || uploadingMain || uploadingSub}
                                        className="px-10 py-4 rounded-2xl bg-[var(--foreground)] text-[var(--background)] text-[10px] font-bold uppercase tracking-[0.25em] shadow-2xl transition hover:scale-[1.03] active:scale-95 disabled:opacity-50 flex items-center gap-3"
                                    >
                                        {submitting ? <Loader2 className="animate-spin" size={14} /> : null}
                                        {editingId ? "Update Project" : "Launch Project"}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
