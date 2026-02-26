import { useState, useEffect } from "react";
import { Clock, MapPin, ShieldCheck, Zap, ArrowLeft, Plus, History, Info, Calendar as CalendarIcon, Activity, ArrowRight } from "lucide-react";
import { cn } from "../../../utils/helper";
import toast from "react-hot-toast";

interface Pass {
    id: string;
    reason: string;
    time: string;
    date: string;
    duration: string;
    venue: string;
    status: "active" | "expired" | "pending";
    timeLeft?: number;
}

export default function MovementPass() {
    const [view, setView] = useState<"list" | "active">("list");
    const [selectedPass, setSelectedPass] = useState<Pass | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // Form States
    const [reason, setReason] = useState("");
    const [fromTime, setFromTime] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    // Mock History
    const [history, setHistory] = useState<Pass[]>([
        { id: "M-9021", reason: "Medical Consultation", time: "10:30 AM", date: "2026-02-24", duration: "10m", venue: "A-Block Clinic", status: "expired" },
        { id: "L-4412", reason: "Research Resource", time: "02:15 PM", date: "2026-02-23", duration: "15m", venue: "Library Hub", status: "expired" },
    ]);

    const handleCreatePass = () => {
        if (!reason || !fromTime || !date) {
            toast.error("Complete all fields");
            return;
        }

        const newPass: Pass = {
            id: `ACT-${Math.floor(1000 + Math.random() * 9000)}`,
            reason,
            time: fromTime,
            date,
            duration: "10:00",
            venue: "Proctorial Office",
            status: "active",
            timeLeft: 600
        };

        setHistory([newPass, ...history]);
        setSelectedPass(newPass);
        setView("active");
        setIsCreateModalOpen(false);
        toast.success("Pass Authorized");

        setReason("");
        setFromTime("");
    };

    const handleTouchCard = (pass: Pass) => {
        setSelectedPass({ ...pass, timeLeft: pass.status === "active" ? pass.timeLeft : 0 });
        setView("active");
    };

    return (
        <div className="max-w-[1200px] mx-auto space-y-8 pb-20 animate-in fade-in duration-700 px-4 md:px-6">

            {/* Header / Command Controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-10">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2.5 bg-primary-500/10 text-primary-500 border border-primary-500/20 px-4 py-1.5 rounded-full">
                        <Zap size={12} strokeWidth={3} className="animate-pulse" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.3em]">TRANSIT PROTOCOL</span>
                    </div>
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white uppercase tracking-tight leading-none">Node Transition</h1>
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-2 italic opacity-80">Secure identity propagation across campus networks</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:flex gap-3 w-full md:w-auto">
                    {view === "active" ? (
                        <button
                            onClick={() => setView("list")}
                            className="flex items-center justify-center gap-2.5 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-[10px] uppercase tracking-widest px-6 py-4 rounded-xl border border-slate-200 dark:border-slate-800 transition-all active:scale-95"
                        >
                            <ArrowLeft size={14} strokeWidth={3} /> Registry
                        </button>
                    ) : (
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="flex items-center justify-center gap-2.5 bg-primary-600 text-white font-bold text-[10px] uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl shadow-primary-500/10 transition-all active:scale-95 hover:bg-primary-700"
                        >
                            <Plus size={14} strokeWidth={3} /> Request Pass
                        </button>
                    )}
                </div>
            </div>

            {view === "list" ? (
                <div className="space-y-8">
                    <div className="flex items-center gap-3 px-2">
                        <History size={18} strokeWidth={3} className="text-slate-400" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Historical Log Registry</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {history.length > 0 ? history.map((pass) => (
                            <div
                                key={pass.id}
                                onClick={() => handleTouchCard(pass)}
                                className={cn(
                                    "bento-card group flex flex-col justify-between h-[220px] cursor-pointer",
                                    pass.status === "active" && "border-primary-500 bg-primary-500/5 shadow-primary-500/10"
                                )}
                            >
                                <div className="flex items-start justify-between">
                                    <div className={cn(
                                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110",
                                        pass.status === "active" ? "bg-primary-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                                    )}>
                                        <Zap size={22} strokeWidth={3} className={pass.status === "active" ? "animate-pulse" : ""} />
                                    </div>
                                    <span className={cn(
                                        "text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border",
                                        pass.status === "active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-slate-100 dark:bg-slate-800 text-slate-400 border-transparent"
                                    )}>
                                        {pass.status}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="text-xl font-semibold text-slate-900 dark:text-white uppercase tracking-tight line-clamp-1 group-hover:text-primary-500 transition-colors">{pass.reason}</h4>
                                    <div className="flex flex-col gap-1 text-[10px] font-medium text-slate-400 uppercase tracking-widest opacity-70">
                                        <div className="flex items-center gap-2"><Clock size={12} strokeWidth={2} className="text-primary-500/60" /> {pass.date} // {pass.time}</div>
                                        <div className="flex items-center gap-2"><MapPin size={12} strokeWidth={2} className="text-sky-500/60" /> {pass.venue}</div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
                                    <span className="text-[10px] font-semibold text-slate-300 tabular-nums">{pass.id}</span>
                                    <ArrowRight size={16} strokeWidth={2} className="text-slate-300/60 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
                                </div>
                            </div>
                        )) : (
                            <div className="col-span-full py-20 text-center space-y-6 bento-card border-none bg-slate-50 dark:bg-slate-900/40">
                                <History size={48} strokeWidth={1} className="mx-auto text-slate-200 dark:text-slate-800" />
                                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em]">Subsystem Empty: No Transitions Registered</p>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="max-w-[700px] mx-auto">
                    <ActivePass selectedPass={selectedPass} onBack={() => setView("list")} />
                </div>
            )}

            {isCreateModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-3xl bg-slate-950/40">
                    <div className="bento-card border-none bg-white dark:bg-slate-950 w-full max-w-xl p-10 space-y-10 shadow-[0_0_100px_rgba(0,0,0,0.2)] animate-in zoom-in-95 duration-300">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-primary-50/50 text-primary-500 border border-primary-100/50 rounded-[1.5rem] flex items-center justify-center">
                                <Plus size={32} strokeWidth={2} />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-[11px] font-semibold text-primary-500 uppercase tracking-[0.3em]">Temporal Authorization</h3>
                                <p className="text-3xl font-semibold text-slate-900 dark:text-white uppercase tracking-tighter leading-none">Request Access Node</p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Reason for Transition</label>
                                <textarea
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    placeholder="EX: LABORATORY RESOURCE ACCESS :: NODE_7_DELTA"
                                    className="w-full h-28 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm font-black text-slate-900 dark:text-white placeholder:text-slate-300 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all resize-none uppercase tracking-widest"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Cycle Date</label>
                                    <div className="relative group">
                                        <CalendarIcon size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500 group-focus-within:scale-110 transition-transform" />
                                        <input
                                            type="date"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-5 pl-14 pr-4 text-xs font-black text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all uppercase"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Sync Time</label>
                                    <div className="relative group">
                                        <Clock size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500 group-focus-within:scale-110 transition-transform" />
                                        <input
                                            type="time"
                                            value={fromTime}
                                            onChange={(e) => setFromTime(e.target.value)}
                                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-5 pl-14 pr-4 text-xs font-black text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all uppercase"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <button
                                onClick={handleCreatePass}
                                className="w-full h-14 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-semibold text-[13px] uppercase tracking-[0.3em] rounded-2xl hover:bg-primary-500 hover:text-white transition-all shadow-xl shadow-slate-200/50 active:scale-[0.98]"
                            >
                                Authorize Identity
                            </button>
                            <button
                                onClick={() => setIsCreateModalOpen(false)}
                                className="w-full py-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest hover:text-rose-500 transition-colors"
                            >
                                Terminate Request
                            </button>
                        </div>

                        <div className="flex gap-4 items-center justify-center p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl opacity-60">
                            <Info size={16} className="text-primary-500" strokeWidth={3} />
                            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-relaxed">System Note: 10-Minute Security Window applies post-authorization.</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const ActivePass = ({ selectedPass, onBack }: { selectedPass: Pass | null, onBack: () => void }) => {
    const [timeLeft, setTimeLeft] = useState(selectedPass?.timeLeft || 0);

    useEffect(() => {
        if (timeLeft <= 0) return;
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!selectedPass) return null;

    return (
        <div className="bento-card bg-slate-950 text-white border-none p-0 overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)] animate-in zoom-in-95 duration-700">

            <div className="p-12 text-center space-y-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/30 rounded-full blur-[100px] -mr-32 -mt-32" />

                <div className="relative z-10 space-y-8">
                    <div className="w-24 h-24 bg-primary-500 text-white rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl border-4 border-white/10 group transition-all">
                        <Zap size={48} strokeWidth={2} className="group-hover:scale-110 transition-transform animate-pulse" />
                    </div>

                    <div>
                        <div className="inline-flex items-center gap-3 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-5 py-2 rounded-full mb-6">
                            <Activity size={14} strokeWidth={2} className="animate-pulse" />
                            <span className="text-[11px] font-semibold uppercase tracking-[0.4em]">Auth Node Sync::Active</span>
                        </div>
                        <h1 className="text-5xl font-semibold tracking-tighter uppercase leading-none tabular-nums text-primary-500">
                            {selectedPass.id}
                        </h1>
                    </div>
                </div>

                <div className="relative z-10 pt-10 border-t border-slate-800 space-y-4">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.5em]">Temporal Validation Window</p>
                    <h2 className={cn(
                        "text-8xl font-semibold tracking-tighter leading-none tabular-nums transition-colors duration-500",
                        timeLeft < 60 ? "text-rose-500 animate-pulse" : "text-white"
                    )}>
                        {formatTime(timeLeft)}
                    </h2>
                </div>

                <div className="relative z-10 pt-16 grid grid-cols-2 gap-6">
                    <div className="bento-card bg-slate-900 border-slate-800 p-6 text-left space-y-3">
                        <div className="flex items-center gap-3 opacity-40">
                            <Clock size={14} strokeWidth={3} />
                            <span className="text-[10px] font-black uppercase tracking-widest">Entry Sync</span>
                        </div>
                        <p className="text-xl font-black uppercase tracking-tight text-white tabular-nums">{selectedPass.time}</p>
                    </div>
                    <div className="bento-card bg-slate-900 border-slate-800 p-6 text-left space-y-3">
                        <div className="flex items-center gap-3 opacity-40">
                            <MapPin size={14} strokeWidth={3} />
                            <span className="text-[10px] font-black uppercase tracking-widest">Auth Vector</span>
                        </div>
                        <p className="text-xl font-black uppercase tracking-tight text-white truncate">{selectedPass.venue}</p>
                    </div>
                </div>

                <div className="relative z-10 pt-10 bg-primary-500/5 p-8 rounded-[2.5rem] border border-primary-500/20">
                    <p className="text-[10px] font-black text-primary-400 uppercase tracking-widest mb-4 italic">Verified Mission Purpose</p>
                    <p className="text-2xl font-black text-white uppercase tracking-tight leading-none group-hover:text-primary-500">
                        {selectedPass.reason}
                    </p>
                </div>

                <div className="relative z-10 pt-10 flex flex-col gap-6">
                    <button
                        onClick={onBack}
                        className="w-full h-20 bg-white text-slate-950 rounded-[2rem] font-black text-[13px] uppercase tracking-[0.5em] hover:bg-rose-500 hover:text-white transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4"
                    >
                        Relinquish Token <ShieldCheck size={20} strokeWidth={3} />
                    </button>
                    <div className="flex items-center justify-center gap-4 text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">
                        <span className="opacity-40">Auth Kernel v4.12.9</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                        <span className="opacity-40">Frequency::Secured</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
