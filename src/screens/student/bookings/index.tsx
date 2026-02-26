import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, Play, CheckCircle, ChevronRight, Fingerprint, Hash, GraduationCap, Lock, ShieldAlert, Zap, Activity, ShieldCheck, Database } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { cn } from "../../../utils/helper";

export default function MyBookings() {
    const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");

    // Mock Student Detail
    const student = {
        name: "Arjun Kumar",
        rollNo: "2024CS102",
        dept: "Computer Science"
    };

    // Mock Data
    const upcomingBookings = [
        {
            id: 1,
            skill: "Java Specialist",
            type: "Coding + MCQ",
            date: "24 Feb, 2026",
            time: "10:00 AM",
            venue: "Lab 1",
            status: "Authorized",
            startTime: new Date("2026-02-24T10:00:00")
        },
        {
            id: 2,
            skill: "Logic Mastery",
            type: "Aptitude",
            date: "26 Feb, 2026",
            time: "02:00 PM",
            venue: "Lab 3",
            status: "Authorized",
            startTime: new Date("2026-02-26T14:00:00")
        }
    ];

    const pastBookings = [
        {
            id: 101,
            skill: "C++ Fundamentals",
            date: "15 Feb, 2026",
            venue: "Lab 2",
            status: "Verified",
            score: "18/20",
            passed: true
        }
    ];

    const canStart = (booking: any) => {
        if (booking.id === 1) return true; // Mock: Force active for demo
        return false;
    };

    return (
        <div className="max-w-[1200px] mx-auto space-y-10 pb-20 animate-in fade-in duration-700 px-4 md:px-6 relative">
            <div className="absolute inset-0 bento-bg opacity-[0.15] pointer-events-none" />

            {/* ── Student Identity Interface ────────────────── */}
            <div className="bento-card border-none bg-white dark:bg-slate-900 p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl shadow-primary-500/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-1000" />

                <div className="flex items-center gap-8 relative z-10 w-full md:w-auto">
                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center shadow-inner border border-slate-200/50 dark:border-slate-800 transition-transform group-hover:border-primary-500/30">
                        <Fingerprint size={28} strokeWidth={2} className="text-primary-500/80" />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 dark:text-white uppercase tracking-tight leading-none">{student.name}</h2>
                            <span className="bg-emerald-500/5 text-emerald-500 border border-emerald-500/10 px-2.5 py-1 rounded-lg text-[8px] font-semibold uppercase tracking-widest">ACTIVE_NODE</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-[9px] font-medium text-slate-400 uppercase tracking-[0.2em] italic opacity-70">
                            <span className="flex items-center gap-1.5"><Hash size={12} strokeWidth={2} className="text-sky-500/60" /> REG_{student.rollNo}</span>
                            <span className="flex items-center gap-1.5"><GraduationCap size={12} strokeWidth={2} className="text-emerald-500/60" /> {student.dept}</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 relative z-10 w-full md:w-auto justify-center">
                    <div className="px-6 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center min-w-[120px]">
                        <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Pending Nodes</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">{upcomingBookings.length}</p>
                    </div>
                    <div className="px-6 py-3 bg-primary-500/5 border border-primary-500/20 rounded-2xl flex flex-col items-center min-w-[120px] shadow-sm">
                        <p className="text-[8px] font-bold text-primary-500 uppercase tracking-widest leading-none mb-1.5">Sync Factor</p>
                        <p className="text-lg font-bold text-primary-600 dark:text-primary-400">98%</p>
                    </div>
                </div>
            </div>

            {/* ── Tabs & Registry Control ────────────────── */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
                <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-primary-500/80">
                        <Database size={18} strokeWidth={2} />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">REGISTRY AUTHORIZATION</span>
                    </div>
                    <h1 className="text-4xl font-semibold text-slate-900 dark:text-white tracking-tighter uppercase leading-none italic opacity-90">Assessment Logs</h1>
                    <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-relaxed max-w-lg opacity-70">
                        Node authorization cycles are strictly governed by station availability and identity verification status.
                    </p>
                </div>

                <div className="flex bg-slate-50 dark:bg-slate-900/50 p-1.5 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl transition-all hover:scale-[1.01]">
                    {[
                        { id: "upcoming", label: "AUTHORIZATIONS", count: upcomingBookings.length, icon: Zap },
                        { id: "past", label: "ARCHIVES", count: pastBookings.length, icon: ShieldCheck }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={cn(
                                "flex items-center gap-4 px-10 py-3.5 rounded-[1.5rem] text-[10px] font-semibold uppercase tracking-[0.2em] transition-all relative overflow-hidden",
                                activeTab === tab.id
                                    ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                                    : "text-slate-400 hover:text-slate-500"
                            )}
                        >
                            <tab.icon size={14} strokeWidth={2} className={activeTab === tab.id ? "text-primary-500/80" : "text-slate-400"} />
                            {tab.label}
                            <span className={cn("px-2 py-0.5 rounded-lg text-[9px] font-semibold tabular-nums transition-colors",
                                activeTab === tab.id ? "bg-primary-500/5 text-primary-500" : "bg-slate-100 dark:bg-slate-800 text-slate-400")}>
                                {tab.count}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Registry Node Grid ────────────────── */}
            <div className="relative z-10">
                {activeTab === "upcoming" ? (
                    <div className="grid gap-8 animate-in slide-in-from-bottom-8 duration-700">
                        {upcomingBookings.map((booking) => (
                            <div key={booking.id} className="group bento-card bg-white dark:bg-slate-900 p-10 flex flex-col md:flex-row md:items-center justify-between gap-10 hover:shadow-[0_0_80px_rgba(99,102,241,0.08)] transition-all duration-700 relative overflow-hidden border-slate-200 dark:border-slate-800">
                                <div className="absolute inset-0 bento-bg opacity-0 group-hover:opacity-[0.1] transition-opacity pointer-events-none" />

                                <div className="flex items-center gap-12 relative z-10">
                                    <div className="w-24 h-24 bg-slate-50 dark:bg-slate-950 rounded-[2.5rem] flex flex-col items-center justify-center border border-slate-200 dark:border-slate-800 shadow-inner group-hover:bg-primary-500 group-hover:text-white group-hover:border-primary-500 transition-all duration-700 transition-transform group-hover:scale-105">
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60 font-mono mb-1">{booking.date.split(" ")[1]}</span>
                                        <span className="text-3xl font-semibold leading-none tabular-nums">{booking.date.split(" ")[0]}</span>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-3xl font-semibold text-slate-800 dark:text-white uppercase tracking-tighter leading-none group-hover:text-primary-500 transition-colors">{booking.skill}</h3>
                                            <span className="bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-lg text-[9px] font-semibold text-slate-400 uppercase tracking-widest border border-slate-100 dark:border-slate-700">{booking.type}</span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-8 text-[11px] font-semibold text-slate-400 uppercase tracking-widest italic opacity-70">
                                            <span className="flex items-center gap-3"><Clock size={16} strokeWidth={2} className="text-amber-500/80" /> {booking.time}</span>
                                            <span className="flex items-center gap-3"><MapPin size={16} strokeWidth={2} className="text-sky-500/80" /> {booking.venue}</span>
                                            <span className="flex items-center gap-3"><Activity size={16} strokeWidth={2} className="text-primary-500/80" /> STATUS_AUTH</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 relative z-10">
                                    {canStart(booking) ? (
                                        <Link to={`/assessment/${booking.id}`}>
                                            <Button className="h-20 px-12 rounded-[2.5rem] bg-slate-950 dark:bg-white dark:text-slate-950 text-white shadow-2xl hover:bg-primary-500 hover:text-white group/btn">
                                                START_NODE <Play size={18} fill="currentColor" className="group-hover/btn:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    ) : (
                                        <div className="h-20 px-12 rounded-[2.5rem] bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-400 font-black text-[12px] uppercase tracking-[0.3em] flex items-center gap-4 cursor-not-allowed opacity-60">
                                            <Lock size={18} strokeWidth={3} /> NODE_LOCKED
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid gap-8 animate-in slide-in-from-bottom-8 duration-700">
                        {pastBookings.map((booking) => (
                            <div key={booking.id} className="bento-card bg-slate-50/50 dark:bg-slate-900/40 p-10 flex flex-col md:flex-row md:items-center justify-between gap-10 hover:bg-white dark:hover:bg-slate-900 transition-all border-l-8 border-l-emerald-500 border-slate-200 dark:border-slate-800 group">
                                <div className="flex items-center gap-12">
                                    <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 rounded-[2rem] flex items-center justify-center border border-emerald-500/20 shadow-lg shadow-emerald-500/5 group-hover:scale-110 transition-transform">
                                        <CheckCircle size={32} strokeWidth={3} />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">{booking.skill}</h3>
                                        <p className="text-[11px] text-slate-400 font-black uppercase tracking-widest mt-1.5 italic">
                                            {booking.date} · {booking.venue} · ARCHIVE_SYNCHRONIZED
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-12">
                                    <div className="text-right space-y-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Yield Meta</p>
                                        <p className="text-3xl font-black text-emerald-500 tabular-nums leading-none tracking-tighter italic">{booking.score}</p>
                                    </div>
                                    <Link to={`/result/${booking.id}`}>
                                        <button className="w-16 h-16 rounded-[1.5rem] bg-white dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-primary-500 hover:scale-110 transition-all shadow-xl hover:shadow-primary-500/10 border border-slate-200 dark:border-slate-700">
                                            <ChevronRight size={24} strokeWidth={3} />
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
