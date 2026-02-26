import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Clock, Play, CheckCircle, ChevronLeft, Terminal, FileCode2, Send, LayoutList, BrainCircuit, Code, ChevronRight, Activity, ShieldAlert, Zap, ArrowLeft } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { cn } from "../../../utils/helper";
import toast from "react-hot-toast";

type MobilePanel = "question" | "editor";
type AssessmentType = "coding" | "mcq" | "aptitude";

interface Question {
    id: number;
    type: AssessmentType;
    title: string;
    description: string;
    options?: string[];
    correctAnswer?: string;
    examples?: any[];
    testCases?: any[];
    difficulty: string;
}

export default function Assessment() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [timeLeft, setTimeLeft] = useState(3600);
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
    const [code, setCode] = useState(
        "// Write your solution below\n\npublic class Main {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}"
    );
    const [output, setOutput] = useState("");
    const [executing, setExecuting] = useState(false);
    const [mobilePanel] = useState<MobilePanel>("question");

    // Mock Questions with diverse types
    const questions: Question[] = [
        { id: 1, type: "aptitude", title: "Logical Sequence", difficulty: "Easy", description: "Find the next number in the sequence: 2, 6, 12, 20, 30, ?", options: ["36", "40", "42", "48"], correctAnswer: "42" },
        { id: 2, type: "mcq", title: "Subject: Database Management", difficulty: "Moderate", description: "Which normal form is specifically designed to handle multi-valued dependencies?", options: ["1NF", "2NF", "3NF", "4NF"], correctAnswer: "4NF" },
        { id: 3, type: "coding", title: "Two Sum", difficulty: "Easy", description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to target.", examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]" }], testCases: [{ id: 1, status: "pending", input: "[2,7,11,15], 9", expected: "[0,1]", actual: "-" }] }
    ];

    const currentQuestion = questions[currentQuestionIdx];

    const [warningCount, setWarningCount] = useState(0);
    const [showWarning, setShowWarning] = useState(false);
    const [isAutoSubmitting, setIsAutoSubmitting] = useState(false);

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden && !isAutoSubmitting) {
                // Violation
            } else if (!document.hidden && !isAutoSubmitting) {
                handleViolation();
            }
        };

        const handleViolation = () => {
            setWarningCount(prev => {
                const newCount = prev + 1;
                if (newCount >= 3) {
                    autoSubmitTest();
                } else {
                    setShowWarning(true);
                    toast.error(`Warning ${newCount}/3: Do not leave the test environment!`, { icon: '⚠️' });
                }
                return newCount;
            });
        };

        window.addEventListener("visibilitychange", handleVisibilityChange);
        document.addEventListener("contextmenu", (e) => e.preventDefault());

        return () => {
            window.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [isAutoSubmitting]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) { handleSubmit(); clearInterval(timer); return 0; }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${sec < 10 ? "0" : ""}${sec}`;
    };

    const handleRunCode = () => {
        setExecuting(true);
        setOutput("Compiling...");
        setTimeout(() => {
            setOutput("Compilation Successful. Mock execution passed.");
            setExecuting(false);
        }, 1500);
    };

    const autoSubmitTest = () => {
        setIsAutoSubmitting(true);
        toast.error("Test auto-submitted due to focus violations.");
        setTimeout(() => handleSubmit(), 2000);
    };

    const handleSubmit = () => {
        toast.success("Assessment Submitted Successfully!");
        navigate(`/result/${id}`);
    };

    const handleAnswerSelect = (opt: string) => {
        setSelectedAnswers(prev => ({ ...prev, [currentQuestion.id]: opt }));
    };

    return (
        <div className="flex flex-col h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">

            {/* Assessment Violation Overlay */}
            {showWarning && warningCount < 3 && (
                <div className="fixed inset-0 z-[200] bg-slate-950/40 backdrop-blur-3xl flex items-center justify-center p-6 animate-in fade-in duration-500">
                    <div className="bento-card border-none bg-white dark:bg-slate-950 w-full max-w-xl p-12 space-y-10 shadow-[0_0_150px_rgba(244,63,94,0.15)] animate-in zoom-in-95 duration-300">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-rose-500 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-rose-500/20">
                                <ShieldAlert size={40} strokeWidth={3} />
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-[9px] font-bold text-rose-500 uppercase tracking-[0.3em]">Protocol Infraction</h3>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white uppercase tracking-tight leading-none">Authorization Void</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <p className="text-[12px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide leading-relaxed italic">
                                Identity switching or window blurring detected. This node has recorded a synchronization failure.
                            </p>

                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <div className="bento-card bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 p-5 flex flex-col items-center">
                                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mb-2">Failure Magnitude</span>
                                    <span className="text-3xl font-semibold text-rose-500 tabular-nums">{warningCount} / 3</span>
                                </div>
                                <div className="bento-card bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 p-5 flex flex-col items-center">
                                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mb-2">Next Outcome</span>
                                    <span className="text-[10px] font-semibold text-slate-900 dark:text-white uppercase tracking-widest">TERMINATION</span>
                                </div>
                            </div>
                        </div>

                        <Button onClick={() => setShowWarning(false)} className="w-full h-16 bg-slate-950 dark:bg-white dark:text-slate-950 text-white font-bold text-[12px] uppercase tracking-[0.3em] rounded-2xl hover:bg-primary-500 hover:text-white transition-all shadow-xl active:scale-[0.98]">
                            Resync Identity
                        </Button>
                    </div>
                </div>
            )}

            {/* ── Control Header ────────────────── */}
            <header className="h-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between px-10 shrink-0 z-50">
                <div className="flex items-center gap-8">
                    <button onClick={() => navigate(-1)} className="p-4 bg-slate-50 dark:bg-slate-900 hover:bg-primary-500 hover:text-white rounded-2xl text-slate-400 transition-all active:scale-90 border border-slate-200 dark:border-slate-800">
                        <ChevronLeft size={22} strokeWidth={3} />
                    </button>
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <h1 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-tight leading-none">{currentQuestion.title}</h1>
                            <span className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-500 px-2.5 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest border border-primary-500/20">
                                NODE_{currentQuestionIdx + 1}
                            </span>
                        </div>
                        <div className="flex items-center gap-3 text-[8px] font-bold text-slate-400 uppercase tracking-widest italic">
                            <span>System Synchronized</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full" />
                            <span>Efficiency: 98.4%</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className={cn("flex flex-col items-end px-5 py-1.5 rounded-xl border transition-all duration-500",
                        timeLeft < 300 ? "bg-rose-500/10 border-rose-500 text-rose-500 animate-pulse" : "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white")}>
                        <span className="text-[8px] font-semibold uppercase tracking-widest opacity-60 flex items-center gap-1.5 mb-0.5">
                            <Clock size={10} strokeWidth={2} /> Temporal Window
                        </span>
                        <span className="text-lg font-semibold tabular-nums tracking-tighter leading-none">{formatTime(timeLeft)}</span>
                    </div>
                    <Button onClick={handleSubmit} className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 h-12 px-8 rounded-xl shadow-lg flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest">
                        <Send size={16} strokeWidth={2} /> Terminate & Sync
                    </Button>
                </div>
            </header>

            {/* ── Main Neural Interface ────────────────────── */}
            <main className="flex-1 flex overflow-hidden relative">
                <div className="absolute inset-0 bento-bg opacity-[0.4] pointer-events-none" />

                {/* Left Block: Question Engine */}
                <div className={cn("w-full md:w-1/2 lg:w-[45%] bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 flex flex-col relative z-10 animate-in fade-in slide-in-from-left-6 duration-1000", mobilePanel === "question" ? "flex" : "hidden md:flex")}>
                    <div className="flex-1 overflow-y-auto p-12 space-y-12 scrollbar-none">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="p-4 bg-primary-50/50 text-primary-500 rounded-2xl border border-primary-100/50">
                                    {currentQuestion.type === "coding" ? <Code size={24} strokeWidth={1.8} /> :
                                        currentQuestion.type === "aptitude" ? <BrainCircuit size={24} strokeWidth={1.8} /> :
                                            <LayoutList size={24} strokeWidth={1.8} />}
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-[0.3em]">Probe type: {currentQuestion.type}</span>
                                    <h2 className="text-2xl font-semibold text-slate-800 dark:text-white uppercase tracking-tight leading-none">{currentQuestion.difficulty} Frequency</h2>
                                </div>
                            </div>

                            <div className="bento-card bg-slate-50 dark:bg-slate-900 border-none p-8 relative group overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-[2000ms]" />
                                <p className="text-lg font-semibold text-slate-800 dark:text-slate-300 uppercase leading-snug tracking-tight relative z-10 italic">"{currentQuestion.description}"</p>
                            </div>
                        </div>

                        {currentQuestion.type === "coding" ? (
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 px-2">
                                        <Activity size={16} strokeWidth={2} className="text-primary-500/60" />
                                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-[0.3em]">I/O Sequence Examples</span>
                                    </div>
                                    {currentQuestion.examples?.map((ex, i) => (
                                        <div key={i} className="grid grid-cols-1 gap-4">
                                            <div className="bento-card bg-slate-900 border-none p-5 space-y-4">
                                                <div className="space-y-2">
                                                    <span className="text-[8px] font-semibold text-slate-500 uppercase tracking-widest font-mono">Input Vector</span>
                                                    <code className="text-[11px] font-mono text-emerald-400 bg-emerald-400/5 p-3 rounded-xl border border-emerald-400/10 block uppercase tracking-wider">{ex.input}</code>
                                                </div>
                                                <div className="space-y-2">
                                                    <span className="text-[8px] font-semibold text-slate-500 uppercase tracking-widest font-mono">Expected Output</span>
                                                    <code className="text-[11px] font-mono text-primary-400 bg-primary-400/5 p-3 rounded-xl border border-primary-400/10 block uppercase tracking-wider">{ex.output}</code>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 px-2">
                                    <Zap size={16} strokeWidth={3} className="text-amber-500" />
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Evaluation Options</span>
                                </div>
                                <div className="grid gap-4">
                                    {currentQuestion.options?.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleAnswerSelect(opt)}
                                            className={cn(
                                                "bento-card p-6 flex items-center justify-between group h-20 transition-all",
                                                selectedAnswers[currentQuestion.id] === opt
                                                    ? "bg-primary-500 border-primary-500 text-white shadow-lg"
                                                    : "bg-slate-50/50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary-500/40"
                                            )}
                                        >
                                            <div className="flex items-center gap-5">
                                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-[10px] font-semibold tabular-nums transition-colors",
                                                    selectedAnswers[currentQuestion.id] === opt ? "bg-white text-primary-500" : "bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-sm")}>
                                                    0{i + 1}
                                                </div>
                                                <span className="text-sm font-semibold uppercase tracking-widest">{opt}</span>
                                            </div>
                                            {selectedAnswers[currentQuestion.id] === opt && <CheckCircle size={20} strokeWidth={2} />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Node Navigation */}
                    <div className="h-32 p-10 border-t border-slate-200 dark:border-slate-900 flex justify-between items-center bg-white dark:bg-slate-950 relative z-20">
                        <button
                            disabled={currentQuestionIdx === 0}
                            onClick={() => setCurrentQuestionIdx(prev => prev - 1)}
                            className="h-10 px-6 rounded-xl text-[10px] font-semibold text-slate-400 uppercase tracking-widest disabled:opacity-20 hover:text-primary-500 transition-all active:scale-95 flex items-center gap-2.5 bg-slate-50/50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm"
                        >
                            <ArrowLeft size={14} strokeWidth={2} /> PREV_NODE
                        </button>
                        <button
                            onClick={() => currentQuestionIdx < questions.length - 1 ? setCurrentQuestionIdx(prev => prev + 1) : handleSubmit()}
                            className="bg-slate-900 dark:bg-white dark:text-slate-900 text-white h-12 px-8 rounded-2xl font-semibold text-[11px] uppercase tracking-[0.3em] flex items-center gap-2.5 hover:bg-primary-500 hover:text-white transition-all active:scale-[0.98] shadow-lg shadow-slate-200/50"
                        >
                            {currentQuestionIdx === questions.length - 1 ? "FINALIZE SYNC" : "ADVANCE NODE"} <ChevronRight size={16} strokeWidth={2} />
                        </button>
                    </div>
                </div>

                {/* Right Block: Compute Environment */}
                <div className={cn("flex-1 flex flex-col bg-slate-950 relative z-10", currentQuestion.type === "coding" ? (mobilePanel === "editor" ? "flex" : "hidden md:flex") : "hidden lg:flex")}>
                    {currentQuestion.type === "coding" ? (
                        <>
                            <div className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-10 shrink-0">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 shadow-inner">
                                        <FileCode2 size={16} className="text-primary-500" strokeWidth={3} />
                                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] font-mono">PROXIMA_MAIN.JAVA</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em] font-mono animate-pulse">TERMINAL::READ_ONLY=FALSE</span>
                                </div>
                            </div>
                            <div className="flex-1 relative overflow-hidden group">
                                <div className="absolute left-0 top-0 bottom-0 w-14 bg-slate-950 border-r border-slate-900 flex flex-col items-center py-8 select-none pointer-events-none text-slate-800 font-mono text-[10px] space-y-[26px]">
                                    {Array.from({ length: 40 }).map((_, i) => <span key={i} className="tabular-nums">{i + 1}</span>)}
                                </div>
                                <textarea
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    className="w-full h-full bg-transparent text-slate-300 font-mono p-8 pl-20 resize-none focus:outline-none text-sm leading-8 selection:bg-primary-500/30 scrollbar-none tracking-wide"
                                    spellCheck={false}
                                />
                            </div>
                            <div className="h-28 px-10 bg-slate-900 border-t border-slate-800 flex items-center justify-between shrink-0">
                                <div className="flex-1 pr-10">
                                    <div className="flex items-center gap-3 text-slate-500 mb-2">
                                        <Terminal size={14} strokeWidth={3} />
                                        <span className="text-[9px] font-black uppercase tracking-[0.3em]">Console Output Stream</span>
                                    </div>
                                    <p className="text-[11px] font-black text-emerald-500 uppercase tracking-widest font-mono truncate">
                                        {output || ":: LOG STREAM INITIALIZED. AWAITING INPUT ::"}
                                    </p>
                                </div>
                                <Button onClick={handleRunCode} disabled={executing} className="bg-slate-950 h-16 px-8 rounded-2xl border-2 border-slate-800 hover:border-primary-500 hover:text-white group">
                                    {executing ? <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Play size={16} strokeWidth={3} fill="currentColor" />}
                                    <span className="ml-3">EXECUTE UNIT</span>
                                </Button>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-20 text-center space-y-12 bg-slate-950 relative overflow-hidden">
                            <div className="absolute inset-0 bento-bg opacity-10" />
                            <div className="w-56 h-56 bg-primary-500/10 rounded-[4rem] flex items-center justify-center text-primary-500 shadow-[0_0_100px_rgba(99,102,241,0.15)] relative group animate-pulse">
                                <BrainCircuit size={100} strokeWidth={1} className="relative z-10" />
                            </div>
                            <div className="space-y-4 relative z-10 max-w-lg">
                                <h3 className="text-3xl font-bold text-white uppercase tracking-tight italic">Theory Probe Node</h3>
                                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.3em] leading-relaxed">Respond to the logical or theoretical node on the left. Secure selection is recorded on identity resync.</p>
                            </div>
                            <div className="flex gap-6 relative z-10">
                                <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce duration-1000" />
                                <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce duration-1000 delay-200" />
                                <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce duration-1000 delay-400" />
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
