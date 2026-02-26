import { useState } from "react";
import type { ReactNode } from "react";
import { Code2, Database, Cpu, ChevronRight, Search, PlusCircle, Sparkles, Filter, Bookmark, Palette, Terminal, ArrowRight, BookCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../../utils/helper";
import toast from "react-hot-toast";

interface Course {
    id: string;
    name: string;
    icon: ReactNode;
    students: string;
    color: string;
    registered: boolean;
    level: string;
    type: "Coding" | "MCQ" | "Aptitude" | "Combined";
    description: string;
}

export default function SkillDiscovery() {
    const [activeTab, setActiveTab] = useState<"discovery" | "my-skills">("discovery");

    // Mock Data - Removed Rating
    const allCourses: Course[] = [
        { id: "java", name: "Java Specialist", icon: <Code2 size={24} />, students: "1.2k", color: "text-blue-500 bg-blue-50/50", registered: true, level: "Intermediate", type: "Coding", description: "Deep dive into JVM architecture and concurrency." },
        { id: "python", name: "Python for AI", icon: <Database size={24} />, students: "3.5k", color: "text-emerald-500 bg-emerald-50/50", registered: true, level: "Beginner", type: "Combined", description: "Machine learning fundamentals and data science." },
        { id: "aptitude", name: "Logic Mastery", icon: <BookCheck size={24} />, students: "2.1k", color: "text-rose-500 bg-rose-50/50", registered: false, level: "Moderate", type: "Aptitude", description: "Quantitative and logical reasoning challenges." },
        { id: "cpp", name: "Advanced C++", icon: <Terminal size={24} />, students: "800", color: "text-sky-500 bg-sky-50/50", registered: false, level: "Advanced", type: "Coding", description: "System level programming and memory control." },
        { id: "web", name: "UI Architecture", icon: <Palette size={24} />, students: "2.1k", color: "text-indigo-500 bg-indigo-50/50", registered: false, level: "Beginner", type: "MCQ", description: "Design principles and front-end frameworks." },
        { id: "hardware", name: "Node Systems", icon: <Cpu size={24} />, students: "600", color: "text-amber-500 bg-amber-50/50", registered: false, level: "Advanced", type: "Combined", description: "Embedded systems and real-time processing." },
    ];

    const [courses, setCourses] = useState(allCourses);

    const handleRegister = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        setCourses(prev => prev.map(c => c.id === id ? { ...c, registered: true } : c));
        toast.success("Skill Node Linked successfully!");
    };

    const displayCourses = activeTab === "discovery"
        ? courses
        : courses.filter(c => c.registered);

    return (
        <div className="max-w-[1200px] mx-auto space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-6 duration-700 font-body px-4 xl:px-0 relative overflow-hidden">

            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />

            {/* Header section - Compact & Professional */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 relative z-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-primary-600 dark:text-primary-400 opacity-80">
                        <Sparkles size={14} strokeWidth={2} />
                        <span className="text-[9px] font-semibold uppercase tracking-[0.3em]">Evaluation Pathways</span>
                    </div>
                    <h1 className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight uppercase leading-none">Skill Discovery</h1>
                    <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest max-w-lg leading-relaxed opacity-70">Secure your registration in specialized academic milestones.</p>
                </div>

                <div className="flex bg-white/60 dark:bg-slate-900/50 backdrop-blur-md p-1.5 rounded-2xl w-fit border border-gray-100 dark:border-slate-800 shadow-sm transition-transform hover:scale-[1.02]">
                    {["discovery", "my-skills"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[8px] font-semibold uppercase tracking-[0.3em] transition-all",
                                activeTab === tab ? "bg-white dark:bg-slate-800 text-primary-600 dark:text-white shadow-sm" : "text-gray-400 hover:text-gray-500"
                            )}
                        >
                            {tab === "discovery" ? "EXPLORE" : "REGISTERED"}
                        </button>
                    ))}
                </div>
            </div>

            {/* Filter / Search Bar - Slimmed down */}
            <div className="flex flex-col md:flex-row gap-4 relative z-10">
                <div className="relative group flex-1">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={14} />
                    <input
                        type="text"
                        placeholder="SEARCH NODES (APTITUDE, MCQ, CODING...)"
                        className="w-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-gray-100 dark:border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-[10px] font-bold uppercase tracking-widest focus:bg-white dark:focus:bg-slate-800 outline-none shadow-sm transition-all"
                    />
                </div>
                <div className="flex gap-2">
                    <button className="px-5 flex items-center gap-2.5 bg-white/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-xl text-[8px] font-semibold text-slate-400 uppercase tracking-widest hover:bg-white transition-all shadow-sm">
                        <Filter size={12} strokeWidth={1.5} /> FILTERS
                    </button>
                    <button className="px-5 flex items-center gap-2.5 bg-white/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-xl text-[8px] font-semibold text-slate-400 uppercase tracking-widest hover:bg-white transition-all shadow-sm">
                        SORT <ChevronRight size={12} strokeWidth={1.5} className="rotate-90" />
                    </button>
                </div>
            </div>

            {/* Course Grid - Neatened cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                {displayCourses.map((course, idx) => (
                    <div
                        key={course.id}
                        className="group bg-white dark:bg-slate-900/80 rounded-[40px] border border-gray-100 dark:border-slate-800 p-8 flex flex-col hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-200/20 transition-all duration-500 relative overflow-hidden animate-in slide-in-from-bottom-4"
                        style={{ animationDelay: `${idx * 100}ms` }}
                    >
                        {/* Mesh Effect on Hover */}
                        <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-[0.05] transition-opacity pointer-events-none" />

                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm", course.color, "dark:bg-slate-800")}>
                                {course.icon}
                            </div>
                            <div className="flex flex-col items-end gap-1.5">
                                <span className="text-[7.5px] font-bold text-gray-300 uppercase tracking-[0.2em]">{course.level} Tier</span>
                                <div className="px-2.5 py-1 bg-gray-50/50 dark:bg-slate-800 rounded-lg flex items-center gap-1.5 border border-gray-100 dark:border-slate-700">
                                    <Zap size={9} className="text-primary-500 fill-primary-500" />
                                    <span className="text-[8px] font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest">{course.type}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 space-y-2.5 relative z-10">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white tracking-tight uppercase leading-none group-hover:text-primary-600 transition-colors">{course.name}</h3>
                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed line-clamp-2">{course.description}</p>
                            <div className="flex items-center gap-2 pt-1.5 text-[7.5px] text-gray-400 font-bold uppercase tracking-[0.2em]">
                                <UserGroup size={10} className="shrink-0 text-sky-500" />
                                <span>{course.students} Researchers Active</span>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-slate-50 dark:border-slate-800/50 relative z-10">
                            {course.registered ? (
                                <Link to={`/skills/${course.id}`}>
                                    <button className="w-full h-11 rounded-2xl bg-primary-50/50 text-primary-600 dark:text-primary-400 font-semibold text-[9px] tracking-[0.2em] uppercase hover:bg-primary-600 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2 group/btn">
                                        ACCESS NODE <ArrowRight size={12} strokeWidth={1.5} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </Link>
                            ) : (
                                <button
                                    onClick={(e) => handleRegister(course.id, e)}
                                    className="w-full h-11 rounded-2xl bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-semibold text-[9px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-primary-600 hover:text-white transition-all active:scale-95 shadow-xl shadow-slate-200 dark:shadow-none"
                                >
                                    <PlusCircle size={12} strokeWidth={1.5} /> LINK IDENTITY
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {displayCourses.length === 0 && (activeTab === "my-skills") && (
                <div className="py-24 text-center space-y-6 animate-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 bg-gray-50 dark:bg-slate-900 rounded-[30px] flex items-center justify-center mx-auto text-gray-200 shadow-inner">
                        <Bookmark size={32} />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-lg font-extrabold text-gray-800 dark:text-white uppercase tracking-tight">Archives Empty</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest max-w-xs mx-auto">Discover and link new skill nodes to build your academic registry.</p>
                    </div>
                    <button
                        onClick={() => setActiveTab("discovery")}
                        className="text-[9px] font-black text-primary-600 uppercase tracking-[0.3em] hover:opacity-70 transition-opacity"
                    >
                        Browse Discovery Nodes
                    </button>
                </div>
            )}
        </div>
    );
}

const UserGroup = ({ size, className }: { size: number, className: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);
