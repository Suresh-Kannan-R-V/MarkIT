import { Link } from "react-router-dom";
import { CheckCircle, Award, AlertTriangle, Activity, Target, Clock, Zap, ChevronRight, Hash } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { cn } from "../../../utils/helper";

export default function Result() {
    // Mock Result Data
    const result = {
        score: 85,
        totalScore: 100,
        status: "Passed",
        questions: [
            { id: 1, title: "Two Sum", status: "passed", score: 50, maxScore: 50 },
            { id: 2, title: "Reverse String", status: "partial", score: 35, maxScore: 50 }
        ],
        timeTaken: "45m 20s",
        accuracy: "92%"
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 animate-in fade-in duration-700">
            <div className="absolute inset-0 bento-bg opacity-[0.2] pointer-events-none" />

            <div className="w-full max-w-2xl bento-card bg-white dark:bg-slate-950 border-none p-12 space-y-12 relative overflow-hidden shadow-[0_0_100px_rgba(99,102,241,0.1)]">
                {/* Status Header */}
                <div className="flex flex-col items-center text-center space-y-8 relative z-10">
                    <div className={cn(
                        "w-32 h-32 rounded-[3.5rem] flex items-center justify-center shadow-2xl transition-transform duration-500 hover:rotate-6",
                        result.status === "Passed"
                            ? "bg-emerald-500/90 text-white shadow-emerald-500/10"
                            : "bg-rose-500/90 text-white shadow-rose-500/10"
                    )}>
                        {result.status === "Passed" ? <Award size={64} strokeWidth={1.8} /> : <Zap size={64} strokeWidth={1.8} />}
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-center gap-3">
                            <span className={cn("px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.3em] border",
                                result.status === "Passed" ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/10" : "bg-rose-500/5 text-rose-500 border-rose-500/10")}>
                                {result.status} EVALUATION
                            </span>
                        </div>
                        <h1 className="text-4xl font-semibold text-slate-900 dark:text-white uppercase tracking-tighter leading-none italic opacity-90">
                            NODE_SYNCHRONIZED
                        </h1>
                        <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400 max-w-sm uppercase tracking-wider leading-relaxed opacity-70">
                            {result.status === "Passed"
                                ? "Assessment cycle complete. Your skill vectors have been successfully updated in registry."
                                : "Partial sync failure. Re-authorization required for full node access."}
                        </p>
                    </div>
                </div>

                {/* Score Matrix */}
                <div className="grid grid-cols-3 gap-6 relative z-10">
                    {[
                        { label: "Aggregate Score", value: `${result.score}/${result.totalScore}`, icon: Target, color: "text-primary-500" },
                        { label: "Temporal Span", value: result.timeTaken, icon: Clock, color: "text-amber-500" },
                        { label: "Precision Rate", value: result.accuracy, icon: Activity, color: "text-emerald-500" }
                    ].map((stat, i) => (
                        <div key={i} className="bento-card bg-slate-50/50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 p-6 space-y-4">
                            <div className="flex items-center gap-3 opacity-60">
                                <stat.icon size={14} strokeWidth={2} className={stat.color} />
                                <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest">{stat.label}</span>
                            </div>
                            <span className="text-2xl font-semibold text-slate-900 dark:text-white uppercase tracking-tighter leading-none tabular-nums block">
                                {stat.value}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Question Vector Breakdown */}
                <div className="space-y-6 relative z-10">
                    <div className="flex justify-between items-center px-4">
                        <div className="flex items-center gap-3">
                            <Hash size={14} strokeWidth={2} className="text-slate-400 opacity-60" />
                            <h3 className="text-[11px] font-semibold text-slate-800 dark:text-white uppercase tracking-[0.4em]">Probe Breakdown</h3>
                        </div>
                        <span className="text-[9px] font-medium text-slate-400 uppercase tracking-widest">Efficiency Logs</span>
                    </div>

                    <div className="space-y-4">
                        {result.questions.map((q) => (
                            <div key={q.id} className="bento-card flex justify-between items-center p-6 bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:translate-x-2 transition-all group h-20">
                                <div className="flex items-center gap-6">
                                    <div className={cn(
                                        "w-10 h-10 rounded-xl flex items-center justify-center",
                                        q.status === "passed" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                                    )}>
                                        {q.status === "passed" ? <CheckCircle size={20} strokeWidth={3} /> : <AlertTriangle size={20} strokeWidth={3} />}
                                    </div>
                                    <span className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest group-hover:text-primary-500 transition-colors">{q.title}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-lg font-black text-slate-900 dark:text-white tabular-nums">{q.score}</span>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter ml-2">/ {q.maxScore}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-6 relative z-10 pt-4">
                    <Link to="/assessment/history" className="flex-1">
                        <Button variant="outline" className="w-full h-14 rounded-[2rem] text-[10px] font-semibold uppercase tracking-[0.2em] border-slate-100 bg-white dark:bg-slate-900 dark:border-slate-800">
                            Detailed Metrics
                        </Button>
                    </Link>
                    <Link to="/dashboard" className="flex-1">
                        <Button className="w-full h-14 rounded-[2rem] gap-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white shadow-xl shadow-slate-200/50 font-semibold text-[10px] uppercase tracking-[0.2em]">
                            Return to Interface <ChevronRight size={16} strokeWidth={2} />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
