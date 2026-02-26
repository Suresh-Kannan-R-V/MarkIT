import { useState, useRef, useEffect } from "react";
import { MapPin, ArrowRight, ShieldCheck, Sparkles, Fingerprint, Hash, GraduationCap, CheckCircle2, History, Send, Clock, UserCircle2, Camera, X } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { cn } from "../../../utils/helper";
import toast from "react-hot-toast";

export default function MarkAttendance() {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [showOtpModal, setShowOtpModal] = useState(false);
    const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearInterval(timer);
        }
    }, [timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Mock Student Detail
    const student = {
        name: "Arjun Kumar",
        rollNo: "2024CS102",
        dept: "Computer Science",
        presentDays: 42,
        totalDays: 48,
        otpSource: "Dr. Elizabeth Diana", // From whom they got OTP
        academicClasses: [
            { id: 1, name: "Database Systems", status: "Present", color: "text-emerald-500 bg-emerald-50/50" },
            { id: 2, name: "Software Eng.", status: "Absent", color: "text-rose-500 bg-rose-50/50" },
            { id: 3, name: "OS Theory", status: "Present", color: "text-emerald-500 bg-emerald-50/50" },
        ],
        sentClasses: [
            { id: 101, name: "Project Lab B", status: "Sent", color: "text-sky-500 bg-sky-50/50" },
            { id: 102, name: "Group Study", status: "Pending", color: "text-amber-500 bg-amber-50/50" },
        ]
    };

    const classInfo = {
        subject: "Systems Design & Architecture",
        teacher: "Dr. Elizabeth Diana",
        period: "12:00 PM - 01:30 PM",
        venue: "Meeting Hall A",
        status: "Active"
    };

    const handleOtpChange = (index: number, value: string) => {
        if (value.length > 1) {
            const val = value.slice(-1);
            const newOtp = [...otp];
            newOtp[index] = val;
            setOtp(newOtp);
            if (index < 5) inputRefs.current[index + 1]?.focus();
            return;
        }
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 5) inputRefs.current[index + 1]?.focus();
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleSubmit = () => {
        const enteredOtp = otp.join("");
        if (enteredOtp.length !== 6) {
            toast.error("Complete identity verification sequence");
            return;
        }
        setIsVerifying(true);
        setTimeout(() => {
            if (enteredOtp === "888888" || enteredOtp === "123456") {
                setIsSuccess(true);
                toast.success("Identity Verified!");
            } else {
                toast.error("Authorization Key Mismatch");
                setIsVerifying(false);
            }
        }, 1200);
    };

    return (
        <div className="max-w-[1200px] mx-auto py-10 px-4 animate-in fade-in slide-in-from-bottom-8 duration-700 font-body space-y-10">

            {/* ── Student Identity Header ────────────────── */}
            <div className="bg-white dark:bg-slate-900/50 rounded-[40px] border border-gray-100 dark:border-slate-800 p-8 flex flex-col lg:flex-row justify-between items-center gap-10 shadow-sm overflow-hidden relative group">
                <div className="absolute inset-0 bg-mesh opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none" />

                <div className="flex items-center gap-8 relative z-10 w-full lg:w-auto">
                    <div className="w-16 h-16 bg-gray-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-inner border border-gray-100/50 dark:border-slate-700 group-hover:rotate-6 transition-transform">
                        <Fingerprint size={28} strokeWidth={1.8} className="text-primary-500/80" />
                    </div>
                    <div className="space-y-1">
                        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white uppercase tracking-tight">{student.name}</h2>
                        <div className="flex flex-wrap items-center gap-4 text-[9px] font-medium text-gray-400 uppercase tracking-[0.2em]">
                            <span className="flex items-center gap-1.5"><Hash size={10} strokeWidth={2} className="text-sky-500/60" /> {student.rollNo}</span>
                            <span className="flex items-center gap-1.5"><GraduationCap size={10} strokeWidth={2} className="text-emerald-500/60" /> {student.dept}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-8 relative z-10 w-full lg:w-auto justify-between lg:justify-end">
                    <div className="text-center lg:text-right">
                        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mb-1">Yield Strength</p>
                        <p className="text-2xl font-bold text-primary-600 leading-none tracking-tight">{Math.round((student.presentDays / student.totalDays) * 100)}<span className="text-sm ml-0.5 opacity-50">%</span></p>
                    </div>
                    <div className="h-12 w-px bg-gray-100 dark:bg-slate-800 hidden lg:block" />
                    <div className="flex gap-2.5">
                        <div className="px-5 py-3.5 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-xl flex flex-col items-center">
                            <p className="text-[7px] font-bold text-emerald-600 uppercase tracking-widest leading-none mb-1.5">Present</p>
                            <p className="text-base font-bold text-emerald-700 dark:text-emerald-400 leading-none">{student.presentDays}</p>
                        </div>
                        <div className="px-5 py-3.5 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-xl flex flex-col items-center">
                            <p className="text-[7px] font-bold text-rose-600 uppercase tracking-widest leading-none mb-1.5">Absent</p>
                            <p className="text-base font-bold text-rose-700 dark:text-rose-400 leading-none">{student.totalDays - student.presentDays}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                {/* ── Center: Sync Workspace ────────────────── */}
                <div className="lg:col-span-8 space-y-10">

                    {/* QR Scanner / OTP Section */}
                    {isSuccess ? (
                        <div className="bg-white p-12 lg:p-20 rounded-[48px] shadow-sm border border-slate-50 text-center animate-in zoom-in-95 duration-500 relative overflow-hidden group/success">
                            <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm border border-emerald-100">
                                <CheckCircle2 size={48} strokeWidth={2} />
                            </div>
                            <h2 className="text-3xl font-semibold text-slate-900 tracking-tight">IDENTITY SECURED</h2>
                            <p className="text-slate-400 mt-4 font-medium tracking-[0.3em] text-[10px] uppercase leading-relaxed max-w-sm mx-auto">
                                Presence successfully logged for <br />
                                <span className="text-primary-500/80 font-semibold">{classInfo.subject}</span>
                            </p>
                            <Button
                                onClick={() => window.location.href = '/dashboard'}
                                className="mt-10 h-16 px-12 bg-primary-500 hover:bg-primary-600 text-white rounded-3xl font-bold text-[12px] uppercase tracking-widest shadow-xl shadow-primary-100 transition-all active:scale-95 border-none mx-auto"
                            >
                                Re-Entry Portal <ArrowRight size={16} className="ml-2" />
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* QR Scanner View */}
                            <div className="bg-white rounded-[48px] border border-slate-50 shadow-sm overflow-hidden p-8 md:p-12 space-y-10 text-center">
                                <div className="space-y-2">
                                    <h1 className="text-2xl font-semibold text-slate-800 uppercase tracking-tight">Scan QR Code</h1>
                                    <p className="text-slate-400 font-medium text-[10px] uppercase tracking-[0.3em]">Maintain focus on authorizer node</p>
                                </div>

                                {/* Scanner Frame Mockup */}
                                <div className="relative w-full max-w-[320px] aspect-square mx-auto rounded-[32px] overflow-hidden bg-slate-900 group/scan">
                                    <div className="absolute inset-4 border-2 border-primary-500/50 rounded-2xl border-dashed animate-pulse" />
                                    <div className="absolute top-0 left-0 w-full h-1 bg-primary-500 shadow-[0_0_20px_rgba(99,102,241,0.8)] animate-[scan_2s_ease-in-out_infinite]" />
                                    <div className="h-full flex flex-col items-center justify-center gap-4 text-white/30 truncate">
                                        <Camera size={48} />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Activating Sensor...</span>
                                    </div>
                                    <style>{`
                                        @keyframes scan {
                                            0%, 100% { top: 10%; }
                                            50% { top: 90%; }
                                        }
                                    `}</style>
                                </div>

                                <div className="flex flex-col items-center gap-6">
                                    <div className="flex items-center gap-2 px-6 py-2 bg-slate-50 rounded-full border border-slate-100">
                                        <Clock size={14} className="text-primary-500" />
                                        <span className="text-[12px] font-bold text-slate-800 tracking-tight">You have {formatTime(timeLeft)} to enter code</span>
                                    </div>

                                    <button
                                        onClick={() => setShowOtpModal(true)}
                                        className="text-primary-500 font-extrabold text-sm uppercase tracking-widest hover:underline"
                                    >
                                        Enter OTP Manually
                                    </button>
                                </div>
                            </div>

                            {/* OTP Modal Overlay */}
                            {showOtpModal && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-0">
                                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowOtpModal(false)} />

                                    <div className="bg-white w-full max-w-[480px] rounded-[56px] p-8 sm:p-14 shadow-2xl relative z-60 animate-in fade-in zoom-in-95 duration-300">
                                        <button
                                            onClick={() => setShowOtpModal(false)}
                                            className="absolute top-8 right-8 p-3 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
                                        >
                                            <X size={20} />
                                        </button>

                                        <div className="text-center mb-12 space-y-4">
                                            <div className="w-16 h-16 bg-primary-50/50 text-primary-500/80 rounded-2xl flex items-center justify-center mx-auto border border-primary-100/50 shadow-sm">
                                                <ShieldCheck size={32} strokeWidth={1.8} />
                                            </div>
                                            <h2 className="text-2xl font-semibold text-slate-800 uppercase tracking-tight">Authorize Identity</h2>
                                            <p className="text-slate-400 font-medium text-[10px] uppercase tracking-[0.3em]">Sign into the academic portal</p>
                                        </div>

                                        <div className="space-y-12">
                                            <div className="flex justify-center gap-3">
                                                {otp.map((digit, index) => (
                                                    <input
                                                        key={index}
                                                        ref={(el) => { inputRefs.current[index] = el; }}
                                                        type="text"
                                                        inputMode="numeric"
                                                        maxLength={1}
                                                        value={digit}
                                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                                        className={cn(
                                                            "w-12 h-16 text-center text-3xl font-semibold rounded-2xl border transition-all outline-none",
                                                            digit
                                                                ? "bg-primary-50/50 text-primary-600 border-primary-200 ring-8 ring-primary-50/30"
                                                                : "bg-slate-50 border-slate-100 focus:bg-white focus:border-primary-100"
                                                        )}
                                                    />
                                                ))}
                                            </div>

                                            {/* Number Pad Mockup */}
                                            <div className="grid grid-cols-3 gap-4 pb-8">
                                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "back"].map((num, i) => (
                                                    <button
                                                        key={i}
                                                        disabled={num === ""}
                                                        onClick={() => {
                                                            if (num === "back") {
                                                                // Find last filled index
                                                                let lastFilledIdx = -1;
                                                                for (let j = otp.length - 1; j >= 0; j--) {
                                                                    if (otp[j] !== "") {
                                                                        lastFilledIdx = j;
                                                                        break;
                                                                    }
                                                                }

                                                                if (lastFilledIdx >= 0) {
                                                                    const newOtp = [...otp];
                                                                    newOtp[lastFilledIdx] = "";
                                                                    setOtp(newOtp);
                                                                    inputRefs.current[lastFilledIdx]?.focus();
                                                                }
                                                            } else if (num !== "") {
                                                                const nextEmptyIdx = otp.findIndex((d: string) => d === "");
                                                                if (nextEmptyIdx >= 0) {
                                                                    const newOtp = [...otp];
                                                                    newOtp[nextEmptyIdx] = num.toString();
                                                                    setOtp(newOtp);
                                                                    if (nextEmptyIdx < 5) inputRefs.current[nextEmptyIdx + 1]?.focus();
                                                                }
                                                            }
                                                        }}
                                                        className={cn(
                                                            "h-14 rounded-2xl flex items-center justify-center text-xl font-medium transition-all active:scale-95",
                                                            num === "" ? "opacity-0" : "bg-slate-50/50 hover:bg-slate-50 text-slate-700 border border-slate-100/50 shadow-sm"
                                                        )}
                                                    >
                                                        {num === "back" ? <ArrowRight className="rotate-180" size={20} /> : num}
                                                    </button>
                                                ))}
                                            </div>

                                            <Button
                                                onClick={handleSubmit}
                                                disabled={isVerifying || otp.includes("")}
                                                className="w-full h-16 bg-[#4f6bff] hover:bg-[#3d58ff] text-white font-bold text-[14px] uppercase tracking-widest rounded-3xl shadow-xl shadow-blue-100 transition-all border-none"
                                            >
                                                {isVerifying ? "VERIFYING..." : "AUTHORIZE"}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Classes Status Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                        {/* Column 1: Academic Classes */}
                        <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-50 pb-6">
                                <div className="space-y-1">
                                    <h3 className="text-[12px] font-semibold text-slate-800 uppercase tracking-tight">Academic Coursework</h3>
                                    <p className="text-[9px] text-slate-400 font-medium uppercase tracking-[0.2em]">Core Subject Sessions</p>
                                </div>
                                <div className="p-2.5 bg-primary-100/50 text-primary-600 rounded-xl">
                                    <History size={16} />
                                </div>
                            </div>
                            <div className="space-y-3">
                                {student.academicClasses.map(cls => (
                                    <div key={cls.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-primary-200 transition-colors">
                                        <span className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">{cls.name}</span>
                                        <div className={cn("px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest", cls.color)}>
                                            {cls.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Column 2: Shared Records */}
                        <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-50 pb-6">
                                <div className="space-y-1">
                                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Shared Records</h3>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em]">Sent Presence Nodes</p>
                                </div>
                                <div className="p-2.5 bg-sky-100/50 text-sky-600 rounded-xl">
                                    <Send size={16} />
                                </div>
                            </div>
                            <div className="space-y-3">
                                {student.sentClasses.map(cls => (
                                    <div key={cls.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-sky-200 transition-colors">
                                        <span className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">{cls.name}</span>
                                        <div className={cn("px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest flex items-center gap-1.5", cls.color)}>
                                            {cls.status === "Sent" ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                                            {cls.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Right Side: Operation Metadata ────────────── */}
                <div className="lg:col-span-4 space-y-8 h-fit">

                    {/* Current Node Metadata */}
                    <div className="bg-white dark:bg-slate-900 p-10 rounded-[48px] border border-gray-100 dark:border-slate-800 shadow-sm space-y-12 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-[0.03] pointer-events-none transition-opacity" />
                        <div className="space-y-1 relative z-10 border-b border-slate-50 dark:border-slate-800 pb-5">
                            <h3 className="text-xl font-semibold text-slate-800 dark:text-white tracking-tight uppercase leading-none">Node Meta</h3>
                            <p className="text-[9px] text-slate-400 font-medium uppercase tracking-[0.3em]">Active Session Access</p>
                        </div>

                        <div className="space-y-10 relative z-10">
                            {[
                                { icon: UserCircle2, label: "Session Tutor", val: classInfo.teacher, color: "text-primary-600", bg: "bg-primary-50/50" },
                                { icon: MapPin, label: "Authorized Venue", val: classInfo.venue, color: "text-sky-600", bg: "bg-sky-50/50" },
                                { icon: Sparkles, label: "Topic Probe", val: classInfo.subject, color: "text-amber-600", bg: "bg-amber-50/50" },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-5 group/item pointer-events-none">
                                    <div className={cn("w-12 h-12 shrink-0 rounded-xl flex items-center justify-center transition-all group-hover:rotate-12", item.bg, item.color, "dark:bg-slate-800 border-b shadow-inner")}>
                                        <item.icon size={18} strokeWidth={2.5} />
                                    </div>
                                    <div className="min-w-0 flex flex-col justify-center">
                                        <p className="text-[8px] font-bold text-gray-400 dark:text-slate-600 uppercase tracking-widest mb-1.5">{item.label}</p>
                                        <p className="text-sm font-bold text-gray-800 dark:text-white truncate uppercase tracking-tight leading-none">{item.val}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}


