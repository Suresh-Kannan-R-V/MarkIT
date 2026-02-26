import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Clock, MapPin, ArrowLeft, ShieldCheck, Code2, Users, Star, ArrowRight, Zap, Target, BookCheck, Terminal, Fingerprint, Hash } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { cn } from "../../../utils/helper";
import toast from "react-hot-toast";

export default function SkillDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<any>(null);

    // Mock Student Detail (for booking)
    const student = {
        name: "Arjun Kumar",
        rollNo: "2024CS102",
        dept: "Computer Science"
    };

    // Mock Detail Data - Removed Rating
    const skillDetails: any = {
        name: id === "java" ? "Java Specialist" : id === "python" ? "Python for AI" : id === "aptitude" ? "Logic Mastery" : "Advanced Course",
        description: "Master the high-level syntax and specialized validation pathways. This node offers a multi-stage assessment including Aptitude, technical MCQs, and production-ready Coding tasks.",
        level: id === "java" ? "Intermediate" : id === "python" ? "Beginner" : "Advanced",
        points: 450,
        type: id === "aptitude" ? "Aptitude" : id === "web" ? "MCQ" : "Combined",
        enrolled: "1.2k",
        syllabus: [
            { title: "Logical Reasoning", type: "Aptitude" },
            { title: "Syntactical MCQs", type: "MCQ" },
            { title: "Algorithm Implementation", type: "Coding" },
            { title: "System Integration", type: "Combined" }
        ]
    };

    const slots = [
        { id: 1, date: "Feb 28, 2026", time: "10:00 AM", venue: "Lab 1", seats: 12, instructor: "Dr. Diana", type: "Full Assessment" },
        { id: 2, date: "Mar 02, 2026", time: "02:00 PM", venue: "Lab 3", seats: 5, instructor: "Prof. Alan", type: "Aptitude + MCQ" },
        { id: 3, date: "Mar 05, 2026", time: "09:00 AM", venue: "Lab 2", seats: 0, instructor: "Ms. Sarah", type: "Coding Only" },
    ];

    const handleBookClick = (slot: any) => {
        setSelectedSlot(slot);
        setIsBookingModalOpen(true);
    };

    const confirmBooking = () => {
        setIsBookingModalOpen(false);
        toast.success("Assessment Slot reserved successfully!");
        navigate("/bookings");
    };

    return (
        <div className="max-w-[1200px] mx-auto space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-5 duration-700 font-body px-4 xl:px-0 relative">

            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary-500/5 rounded-full blur-[100px] -ml-40 -mt-40 pointer-events-none" />

            {/* Header: Dynamic Mild Colors */}
            <div className="flex items-center justify-between relative z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2.5 text-slate-400 hover:text-primary-600 transition-all group"
                >
                    <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl group-hover:bg-primary-50 dark:group-hover:bg-primary-900/10 border border-slate-100 dark:border-slate-800 transition-colors">
                        <ArrowLeft size={16} strokeWidth={2} />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-[0.2em] mb-[-1px]">Back to Discovery</span>
                </button>

                <div className="flex gap-2">
                    <span className="text-[9px] font-semibold bg-rose-50/50 dark:bg-rose-900/10 text-rose-500 px-4 py-2 rounded-xl border border-rose-100/30 dark:border-rose-900/20 uppercase tracking-widest leading-none">8 Nodes</span>
                    <span className="text-[9px] font-semibold bg-emerald-50/50 dark:bg-emerald-900/10 text-emerald-600 px-4 py-2 rounded-xl border border-emerald-100/30 dark:border-emerald-900/20 uppercase tracking-widest leading-none">Level: {skillDetails.level}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">

                {/* ── Left Side: Skill Synopsis ──────────────── */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white dark:bg-slate-900/50 rounded-3xl border border-gray-100 dark:border-slate-800 p-10 shadow-sm group relative overflow-hidden transition-all hover:shadow-xl hover:shadow-primary-100/20">
                        {/* Mesh background */}
                        <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-[0.04] transition-opacity pointer-events-none" />

                        <div className="w-14 h-14 bg-primary-50 dark:bg-slate-800 text-primary-600 rounded-2xl flex items-center justify-center mb-10 shadow-sm group-hover:rotate-12 transition-transform duration-500">
                            {id === "aptitude" ? <BookCheck size={28} strokeWidth={2.5} /> : <Code2 size={28} strokeWidth={2.5} />}
                        </div>
                        <h1 className="text-3xl font-heading font-semibold text-slate-800 dark:text-white tracking-tight leading-none mb-6 uppercase">{skillDetails.name}</h1>
                        <p className="text-slate-400 dark:text-slate-500 text-[11px] font-medium leading-relaxed tracking-widest uppercase mb-10 opacity-70">{skillDetails.description}</p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50/50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                                <Users size={18} strokeWidth={2} className="text-sky-500/80 mx-auto mb-3" />
                                <p className="text-lg font-semibold text-slate-800 dark:text-white leading-none uppercase">{skillDetails.enrolled}</p>
                                <p className="text-[8px] text-slate-400 font-semibold uppercase tracking-widest mt-1.5 font-plus">Enrolled</p>
                            </div>
                            <div className="bg-slate-50/50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                                <Zap size={18} strokeWidth={2} className="text-amber-500/80 mx-auto mb-3" />
                                <p className="text-lg font-semibold text-slate-800 dark:text-white leading-none uppercase">{skillDetails.type}</p>
                                <p className="text-[8px] text-slate-400 font-semibold uppercase tracking-widest mt-1.5 font-plus">Primary Mode</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900/50 rounded-3xl p-10 border border-gray-100 dark:border-slate-800 space-y-8 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative z-10 space-y-6">
                            <div className="flex items-center gap-3 text-gray-400">
                                <Target size={14} className="text-primary-500" />
                                <h4 className="text-[9px] font-black uppercase tracking-[0.3em]">Evaluation Stages</h4>
                            </div>
                            <ul className="space-y-4">
                                {skillDetails.syllabus.map((item: any, i: number) => (
                                    <li key={i} className="flex items-center justify-between group/item">
                                        <div className="flex items-center gap-4">
                                            <div className="w-7 h-7 bg-gray-50 dark:bg-slate-800 text-gray-400 group-hover/item:text-primary-600 rounded-xl flex items-center justify-center text-[10px] font-black border border-gray-100 dark:border-slate-700 transition-colors">{i + 1}</div>
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-600 dark:text-gray-300">{item.title}</span>
                                        </div>
                                        <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest">{item.type}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ── Right Side: Session Booking ────────────── */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-white/50 dark:bg-slate-900/50 rounded-[40px] border border-gray-100 dark:border-slate-800 p-10 md:p-14 shadow-sm relative overflow-hidden group/slots">
                        {/* Mesh Effect */}
                        <div className="absolute inset-0 bg-mesh opacity-0 group-hover/slots:opacity-[0.03] transition-opacity pointer-events-none" />

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 relative z-10">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-heading font-semibold text-slate-800 dark:text-white tracking-tight uppercase leading-none">Assessment Nodes</h2>
                                <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-widest font-plus">Testing restricted to assigned Day, Time & Venue</p>
                            </div>
                            <div className="flex items-center gap-3 bg-rose-50/30 dark:bg-rose-900/10 border border-rose-100/30 dark:border-rose-900/20 px-6 py-3 rounded-2xl">
                                <ShieldCheck size={16} strokeWidth={2} className="text-rose-500" />
                                <span className="text-[10px] font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-widest font-plus">Secure Entry Required</span>
                            </div>
                        </div>

                        <div className="space-y-4 relative z-10">
                            {slots.map((slot) => (
                                <div key={slot.id} className={cn(
                                    "p-8 rounded-3xl border transition-all flex flex-col sm:flex-row items-center justify-between gap-6 group/card",
                                    slot.seats > 0 ? "bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-primary-100/20 hover:-translate-y-1" : "bg-gray-50/20 dark:bg-slate-800/10 border-transparent opacity-60"
                                )}>
                                    <div className="flex items-center gap-8">
                                        <div className="w-16 h-16 bg-slate-50 dark:bg-slate-950 rounded-2xl flex flex-col items-center justify-center border border-slate-100 dark:border-slate-800 group-hover/card:bg-primary-600 group-hover/card:text-white transition-all duration-500">
                                            <span className="text-[8px] font-semibold uppercase tracking-widest opacity-60 font-plus">{slot.date.split(",")[0].split(" ")[0]}</span>
                                            <span className="text-xl font-heading font-semibold leading-none mt-1">{slot.date.split(",")[0].split(" ")[1]}</span>
                                        </div>
                                        <div className="space-y-2 text-center sm:text-left">
                                            <h4 className="text-lg font-heading font-semibold text-slate-800 dark:text-white uppercase leading-none">{slot.time}</h4>
                                            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-[9px] font-semibold text-slate-400 uppercase tracking-widest font-plus">
                                                <span className="flex items-center gap-1.5"><MapPin size={12} strokeWidth={2} className="text-sky-500/80" /> {slot.venue}</span>
                                                <span className="flex items-center gap-1.5"><Terminal size={12} strokeWidth={2} className="text-emerald-500/80" /> {slot.type}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 w-full sm:w-auto">
                                        <span className={cn(
                                            "text-[8px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-lg border",
                                            slot.seats > 5 ? "bg-emerald-50 text-emerald-600 border-emerald-100" : slot.seats > 0 ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-slate-100 text-slate-400 border-transparent opacity-50"
                                        )}>
                                            {slot.seats} Slots Left
                                        </span>
                                        <button
                                            disabled={slot.seats === 0}
                                            onClick={() => handleBookClick(slot)}
                                            className={cn(
                                                "h-12 px-8 rounded-xl font-semibold text-[9px] uppercase tracking-[0.2em] transition-all shadow-sm flex items-center justify-center gap-2",
                                                slot.seats > 0 ? "bg-slate-900 dark:bg-white dark:text-slate-900 text-white hover:bg-primary-600 hover:text-white active:scale-95" : "bg-slate-100 text-slate-400 cursor-not-allowed"
                                            )}
                                        >
                                            RESERVE <ArrowRight size={12} strokeWidth={2} className="group-hover/card:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* Modal - Neatened with Student Details */}
            <Modal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                className="max-w-md bg-white dark:bg-slate-900 rounded-[48px] p-0 overflow-hidden shadow-2xl relative"
            >
                {/* Modal mesh background */}
                <div className="absolute inset-0 bg-mesh opacity-5 pointer-events-none" />

                <div className="p-10 space-y-10 relative z-10">
                    <div className="text-center space-y-6">
                        <div className="w-20 h-20 bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-[28px] flex items-center justify-center mx-auto shadow-sm border border-primary-100 dark:border-primary-900/30">
                            <Fingerprint size={40} strokeWidth={2.5} />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-heading font-extrabold text-gray-800 dark:text-white tracking-tight uppercase">Identity Link</h3>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-plus">Authenticate assessment node reservation</p>
                        </div>
                    </div>

                    {/* Student Identity Section */}
                    <div className="bg-gray-50/50 dark:bg-slate-800/50 p-6 rounded-3xl border border-gray-100 dark:border-slate-800 space-y-4">
                        <div className="flex items-center gap-4 border-b border-gray-100 dark:border-slate-700 pb-4">
                            <div className="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center shadow-sm">
                                <Users size={18} className="text-primary-500" />
                            </div>
                            <div>
                                <p className="text-xs font-black text-gray-800 dark:text-white uppercase tracking-tight">{student.name}</p>
                                <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">{student.rollNo} • {student.dept}</p>
                            </div>
                        </div>

                        {selectedSlot && (
                            <div className="space-y-4 pt-2">
                                <div className="flex justify-between items-center text-[10px]">
                                    <span className="font-bold text-gray-400 uppercase tracking-widest">Node Path</span>
                                    <span className="font-black text-gray-800 dark:text-white uppercase">{skillDetails.name}</span>
                                </div>
                                <div className="flex justify-between items-center text-[10px]">
                                    <span className="font-bold text-gray-400 uppercase tracking-widest">Window</span>
                                    <span className="font-black text-primary-600 dark:text-primary-400 uppercase">{selectedSlot.date} / {selectedSlot.time}</span>
                                </div>
                                <div className="flex justify-between items-center text-[10px]">
                                    <span className="font-bold text-gray-400 uppercase tracking-widest">Station</span>
                                    <span className="font-black text-gray-800 dark:text-white uppercase">{selectedSlot.venue}</span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-3">
                        <p className="text-[9px] text-center text-rose-500 font-semibold uppercase tracking-[0.2em] mb-4">* Entry permitted ONLY at specified window</p>
                        <button
                            onClick={confirmBooking}
                            className="w-full h-14 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-semibold text-[11px] uppercase tracking-[0.2em] rounded-2xl hover:bg-primary-600 hover:text-white transition-all shadow-xl shadow-slate-200/50 active:scale-95"
                        >
                            Authorize Reservation
                        </button>
                        <button
                            onClick={() => setIsBookingModalOpen(false)}
                            className="w-full h-10 text-slate-400 text-[9px] font-semibold uppercase tracking-widest hover:text-slate-600 transition-colors"
                        >
                            Decline Link
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
