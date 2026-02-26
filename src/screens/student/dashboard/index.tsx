import { Calendar, ArrowRight, Target, Sparkles, Bell, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
    // Mock Data
    const student = {
        name: "John Doe",
        dept: "Computer Science",
        institution: "Bannari Amman Institute of Technology",
        year: 3,
        semester: 6,
        attendance: 98,
        leaves: 2,
        workingDays: 45,
        cgpa: 8.92,
        totalScore: 1250,
        registryId: "CS-99201",
        email: "student.gmail.com",
        activeClass: {
            subject: "Computer Science & Engineering",
            time: "10:30 AM",
            venue: "Lab 4",
            id: "CS101"
        },
        bookedSlots: [
            { id: 1, name: "Data Structures", time: "09:00 AM", type: "Lecture" },
            { id: 2, name: "Physics Lab", time: "01:15 PM", type: "Lab" },
        ],
    };

    const skillAwards = [
        { title: "Algorithm Master", points: "+50", time: "10:30 AM", date: "Today", icon: Target, color: "text-primary-500", bg: "bg-primary-50" },
        { title: "UI Expert", points: "+30", time: "02:15 PM", date: "Yesterday", icon: Sparkles, color: "text-amber-500", bg: "bg-amber-50" },
    ];

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 pb-16 animate-in fade-in duration-700 font-plus bg-[#fbfcff]">

            {/* Dash Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                        <div className="w-1.5 h-6 bg-primary-500/70 rounded-full" />
                        <h1 className="text-3xl font-semibold text-slate-900 tracking-tight uppercase">Dashboard</h1>
                    </div>
                    <p className="text-slate-400 font-medium text-[10px] uppercase tracking-[0.4em] px-1">Identity Protocol • {student.name} • {student.registryId}</p>
                </div>

                <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-3xl shadow-sm border border-slate-100/50">
                    <div className="text-right">
                        <p className="text-[9px] font-medium text-slate-400 uppercase tracking-[0.2em] leading-none mb-1">Active Node</p>
                        <p className="text-[13px] font-semibold text-slate-700 uppercase tracking-tight leading-none">{student.dept}</p>
                    </div>
                    <div className="w-px h-6 bg-slate-100 mx-1" />
                    <div className="p-2 text-primary-500 rounded-xl hover:bg-primary-50/50 transition-colors">
                        <Bell size={16} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { label: "CGPA Registry", value: student.cgpa, color: "text-amber-500", bg: "bg-amber-50", suffix: " Points" },
                    { label: "Presence Ratio", value: `${student.attendance}%`, color: "text-primary-500", bg: "bg-primary-50", suffix: " Verified" },
                    { label: "Gross Score", value: student.totalScore, color: "text-emerald-500", bg: "bg-emerald-50", suffix: " Units" },
                ].map((stat) => (
                    <div key={stat.label} className="bento-card group relative overflow-hidden">
                        <p className="text-3xl font-semibold text-slate-900 tracking-tighter tabular-nums">{stat.value}</p>
                        <div className="flex flex-col items-center">
                            <p className="text-[9px] font-medium text-slate-400 uppercase tracking-[0.3em]">{stat.label}</p>
                            <p className="text-[8px] font-normal text-slate-300 uppercase tracking-widest mt-0.5">{stat.suffix}</p>
                        </div>
                        <div className={`absolute bottom-0 left-0 h-0.5 bg-current opacity-10 transition-all group-hover:opacity-100 ${stat.color} w-0 group-hover:w-full`} />
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Side: Activity */}
                <div className="lg:col-span-7 space-y-10">

                    {/* Skill Nodes Section */}
                    <div className="space-y-8">
                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-5 bg-amber-400/70 rounded-full" />
                                <h3 className="text-lg font-semibold text-slate-900 uppercase tracking-tight">Skill Nodes</h3>
                            </div>
                            <span className="text-[9px] font-semibold text-primary-500 uppercase tracking-widest cursor-pointer hover:underline opacity-60 hover:opacity-100">Full Registry</span>
                        </div>
                        <div className="grid grid-cols-1 gap-5">
                            {skillAwards.map((award, i) => (
                                <div key={i} className="bento-card !p-6 flex items-center justify-between group">
                                    <div className="flex items-center gap-6">
                                        <div className={`w-12 h-12 ${award.bg} rounded-2xl flex items-center justify-center ${award.color} border border-white shadow-sm transition-all group-hover:scale-105`}>
                                            <award.icon size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-tight">{award.title}</h4>
                                            <p className="text-[9px] font-light text-slate-400 uppercase tracking-[0.2em] mt-1.5">
                                                Award timestamp <span className="font-medium text-slate-500">{award.time}</span> • {award.date}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-lg font-semibold ${award.color} tracking-tighter`}>{award.points}</p>
                                        <p className="text-[8px] font-medium text-slate-300 uppercase tracking-widest">Skill Units</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Active Class Section */}
                    <div className="space-y-8">
                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-5 bg-primary-500/80 rounded-full" />
                                <h3 className="text-lg font-semibold text-slate-900 uppercase tracking-tight">Active Session</h3>
                            </div>
                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] font-semibold uppercase tracking-[0.2em] border border-emerald-100/50">Live Protocol</span>
                        </div>
                        <div className="bento-card !border-primary-500/10 shadow-2xl shadow-primary-500/5 !p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
                            <div className="flex items-center gap-8 relative z-10">
                                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 border border-primary-100/50 shadow-inner group-hover:scale-105 transition-transform">
                                    <Sparkles size={28} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-slate-900 leading-none mb-3 tracking-tight uppercase">{student.activeClass.subject}</h4>
                                    <div className="flex items-center gap-5 text-[9px] font-medium text-slate-400 uppercase tracking-[0.2em]">
                                        <span className="flex items-center gap-2"><Calendar size={12} className="opacity-50" /> {student.activeClass.time}</span>
                                        <span className="flex items-center gap-2"><Target size={12} className="opacity-50" /> {student.activeClass.venue}</span>
                                    </div>
                                </div>
                            </div>
                            <Link to="/attendance" className="w-full md:w-auto relative z-10">
                                <button className="w-full h-14 px-10 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-semibold text-[11px] uppercase tracking-[0.3em] shadow-xl shadow-primary-500/20 transition-all active:scale-95 flex items-center justify-center gap-3">
                                    SYNC PRESENCE <ArrowRight size={14} />
                                </button>
                            </Link>
                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/5 rounded-full blur-3xl -mr-24 -mt-24" />
                        </div>
                    </div>
                </div>

                {/* Right Side: Meta & Bookings */}
                <div className="lg:col-span-5 space-y-12">

                    {/* Academic Progress Mini */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3 px-2">
                            <div className="w-1.5 h-5 bg-slate-900/80 rounded-full" />
                            <h3 className="text-lg font-semibold text-slate-900 uppercase tracking-tight">Cycle Status</h3>
                        </div>
                        <div className="bento-card !bg-slate-900 border-none shadow-2xl !p-10 relative overflow-hidden group">
                            <div className="relative z-10 flex items-center justify-between">
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <p className="text-[9px] font-medium text-slate-500 uppercase tracking-widest">Registry Phase</p>
                                        <p className="text-2xl font-semibold text-white tracking-tighter tabular-nums uppercase">Year {student.year} • Sem {student.semester}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="h-1.5 w-32 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary-500/80 w-[75%] transition-all duration-1000" />
                                        </div>
                                        <span className="text-[9px] font-semibold text-primary-400/80 tabular-nums uppercase tracking-widest">75% Sync</span>
                                    </div>
                                </div>
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-primary-400 transition-colors">
                                    <GraduationCap size={24} />
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-primary-500/5 group-hover:bg-primary-500/10 transition-colors pointer-events-none" />
                        </div>
                    </div>

                    {/* Booked Slots Mini */}
                    <div className="space-y-8">
                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-5 bg-sky-400/80 rounded-full" />
                                <h3 className="text-lg font-semibold text-slate-900 uppercase tracking-tight">Reserved Nodes</h3>
                            </div>
                            <Link to="/bookings" className="text-[9px] font-semibold text-sky-500 uppercase tracking-widest hover:underline opacity-70 hover:opacity-100">Full Access</Link>
                        </div>
                        <div className="space-y-4">
                            {student.bookedSlots.map((slot) => (
                                <div key={slot.id} className="bento-card !p-5 flex items-center justify-between group">
                                    <div className="flex items-center gap-5">
                                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 group-hover:bg-sky-50 group-hover:text-sky-500 transition-colors">
                                            <Target size={18} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-tight">{slot.name}</h4>
                                            <p className="text-[9px] font-light text-slate-400 uppercase tracking-[0.2em] mt-1.5">{slot.time} • {slot.type}</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={14} className="text-slate-200 group-hover:text-sky-500 transition-all" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
