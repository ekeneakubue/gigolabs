import { Plus, Trash2, Tag, Layers, Search } from "lucide-react";
import prisma from "../../_lib/prisma";

const neu = "rgba(255,255,255,0.55) -5px -5px 9px 0px, rgba(94,104,121,0.35) 5px 5px 9px 0px";
const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";
const neuInset = "inset rgba(255,255,255,0.4) -3px -3px 6px 0px, inset rgba(94,104,121,0.3) 3px 3px 6px 0px";

export default async function AdminSkillsPage() {
    const skills = await prisma.skill.findMany({
        orderBy: { category: 'asc' }
    });

    // Group skills by category for better visualization
    const categories = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) acc[skill.category] = [];
        acc[skill.category].push(skill);
        return acc;
    }, {} as Record<string, typeof skills>);

    return (
        <div className="space-y-10 max-w-6xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Technical Arsenal</h1>
                    <p className="text-[var(--muted-70)] mt-1">Manage the technologies and disciplines you master.</p>
                </div>
                <button
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold transition hover:scale-[1.02] active:scale-95 shadow-xl"
                >
                    <Plus size={18} />
                    Add New Skill
                </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">

                {/* Management Panel (Sidebar) */}
                <div className="lg:col-span-1 space-y-6">
                    <div
                        className="rounded-[2rem] p-8 space-y-6"
                        style={{ background: "var(--background)", boxShadow: neu }}
                    >
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            <Tag size={18} className="text-blue-500" />
                            Quick Entry
                        </h2>
                        <form className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)]">Skill Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Next.js"
                                    className="w-full px-4 py-3 rounded-xl outline-none"
                                    style={{ background: "var(--background)", boxShadow: neuInset }}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-45)]">Category</label>
                                <select
                                    className="w-full px-4 py-3 rounded-xl outline-none appearance-none cursor-pointer"
                                    style={{ background: "var(--background)", boxShadow: neuSm }}
                                >
                                    <option>Framework</option>
                                    <option>Language</option>
                                    <option>Library</option>
                                    <option>Architecture</option>
                                    <option>AI Tool</option>
                                </select>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 rounded-xl bg-[var(--foreground)] text-[var(--background)] font-bold text-sm mt-2 transition hover:opacity-90 active:scale-95"
                            >
                                Save Skill
                            </button>
                        </form>
                    </div>

                    <div className="rounded-[2rem] p-8 bg-black text-white space-y-4">
                        <h3 className="font-bold flex items-center gap-2">
                            <Layers size={18} />
                            Global Config
                        </h3>
                        <p className="text-xs text-gray-400">Skills are displayed on the home page with a floating animation effect based on their category.</p>
                    </div>
                </div>

                {/* Display Area */}
                <div className="lg:col-span-2 space-y-8">
                    {Object.keys(categories).length === 0 ? (
                        <div
                            className="rounded-[2.5rem] p-20 text-center flex flex-col items-center gap-4"
                            style={{ background: "var(--background)", boxShadow: neu }}
                        >
                            <div className="p-5 rounded-full" style={{ boxShadow: neuSm }}>
                                <Wrench size={32} className="text-[var(--muted-30)]" />
                            </div>
                            <p className="font-medium text-[var(--muted-45)]">No skills added to the database yet.</p>
                        </div>
                    ) : (
                        Object.entries(categories).map(([category, items]) => (
                            <div
                                key={category}
                                className="rounded-[2.5rem] p-8 space-y-6"
                                style={{ background: "var(--background)", boxShadow: neu }}
                            >
                                <div className="flex items-center justify-between border-b border-black/5 pb-4">
                                    <h3 className="font-bold text-lg">{category}</h3>
                                    <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-blue-50 text-blue-600 uppercase tracking-widest">
                                        {items.length} items
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {items.map(skill => (
                                        <div
                                            key={skill.id}
                                            className="group relative flex items-center justify-between px-4 py-3 rounded-xl transition duration-300 hover:scale-105"
                                            style={{ background: "var(--background)", boxShadow: neuSm }}
                                        >
                                            <span className="text-sm font-semibold">{skill.name}</span>
                                            <button className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-500">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

function Wrench(props: any) {
    return (
        <svg
            {...props}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
    );
}
