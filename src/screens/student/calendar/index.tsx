import { Calendar as CalendarIcon, Clock, MapPin, Sparkles, ChevronLeft, ChevronRight, Target, Zap } from "lucide-react";
import React from "react";
import { cn } from "../../../utils/helper";

export default function ClassCalendar() {
    const [selectedDate, setSelectedDate] = React.useState(new Date());

    const days = [
        { name: "Mon", date: 24, full: "Monday" },
        { name: "Tue", date: 25, full: "Tuesday" },
        { name: "Wed", date: 26, full: "Wednesday", isToday: true },
        { name: "Thu", date: 27, full: "Thursday" },
        { name: "Fri", date: 28, full: "Friday" },
        { name: "Sat", date: 1, full: "Saturday" },
        { name: "Sun", date: 2, full: "Sunday" },
    ];

    const timelineEvents = [
        {
            id: 1,
            title: "Advanced Data Structs",
            code: "CS302",
            time: "09:00 AM",
            duration: "1h 30m",
            venue: "Lab 402",
            type: "Lecture",
            status: "completed",
            color: "primary"
        },
        {
            id: 2,
            title: "Compiler Design",
            code: "CS401",
            time: "11:00 AM",
            duration: "1h",
            venue: "Main Hall",
            type: "Theory",
            status: "active",
            color: "amber"
        },
        {
            id: 3,
            title: "Project Sync",
            code: "PRJ-B",
            time: "02:00 PM",
            duration: "2h",
            venue: "Innovation Hub",
            type: "Workshop",
            status: "upcoming",
            color: "emerald"
        },
        {
            id: 4,
            title: "Algorithm Analysis",
            code: "CS305",
            time: "04:30 PM",
            duration: "1h",
            venue: "Room 12B",
            type: "Seminar",
            status: "upcoming",
            color: "sky"
        }
    ];

    const hours = Array.from({ length: 9 }, (_, i) => `${i + 9}:00 AM`.replace("13:00 AM", "01:00 PM").replace("14:00 AM", "02:00 PM").replace("15:00 AM", "03:00 PM").replace("16:00 AM", "04:00 PM").replace("17:00 AM", "05:00 PM"));

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 pb-16 animate-in fade-in duration-700 font-plus bg-[#fbfcff]">

            {/* Calendar Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                        <div className="w-1.5 h-6 bg-primary-500/70 rounded-full" />
                        <h1 className="text-3xl font-semibold text-slate-900 tracking-tight uppercase">Daily Pulse</h1>
                    </div>
                    <p className="text-slate-400 font-medium text-[10px] uppercase tracking-[0.4em] px-1">Temporal Node Registry • Feb 2026 • Cycle 0.4</p>
                </div>

                <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-3xl shadow-sm border border-slate-100/50">
                    <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-primary-500">
                        <ChevronLeft size={18} />
                    </button>
                    <div className="text-center px-4">
                        <p className="text-[11px] font-semibold text-slate-700 uppercase tracking-widest whitespace-nowrap">February 2026</p>
                    </div>
                    <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-primary-500">
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* Date Selector Row */}
            <div className="grid grid-cols-7 gap-3 px-2">
                {days.map((day) => (
                    <div
                        key={day.name}
                        className={cn(
                            "bento-card !p-5 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-500 group relative overflow-hidden",
                            day.isToday ? "border-primary-500/30 bg-primary-50/20 shadow-lg shadow-primary-500/5" : "hover:scale-[1.02] active:scale-95"
                        )}
                    >
                        <span className={cn(
                            "text-[10px] font-semibold uppercase tracking-[0.2em]",
                            day.isToday ? "text-primary-600" : "text-slate-400"
                        )}>{day.name}</span>
                        <span className={cn(
                            "text-2xl font-bold tracking-tighter tabular-nums",
                            day.isToday ? "text-slate-900" : "text-slate-700"
                        )}>{day.date < 10 ? `0${day.date}` : day.date}</span>

                        {day.isToday && (
                            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse" />
                        )}
                        {day.isToday && (
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary-500/80 rounded-t-full" />
                        )}
                    </div>
                ))}
            </div>

            {/* Timeline View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Side: Timeline Spine */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bento-card !p-10 relative overflow-hidden">
                        <div className="absolute left-[3.25rem] top-10 bottom-10 w-[1px] bg-slate-100 hidden md:block" />

                        <div className="space-y-12 relative z-10">
                            {timelineEvents.map((event) => (
                                <div key={event.id} className="relative flex flex-col md:flex-row items-start gap-8 group">
                                    {/* Time Marker */}
                                    <div className="shrink-0 w-20 pt-2 flex flex-col items-center md:items-end">
                                        <p className="text-[11px] font-bold text-slate-900 leading-none">{event.time.split(' ')[0]}</p>
                                        <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mt-1">{event.time.split(' ')[1]}</p>
                                    </div>

                                    {/* Node Dot */}
                                    <div className={cn(
                                        "absolute left-[3.25rem] top-3.5 -ml-[5px] w-2.5 h-2.5 rounded-full border-2 border-white transition-all duration-500 group-hover:scale-150 z-20 hidden md:block",
                                        event.status === 'completed' ? "bg-slate-300" :
                                            event.status === 'active' ? "bg-primary-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" :
                                                "bg-white border-slate-200"
                                    )} />

                                    {/* Event Card */}
                                    <div className={cn(
                                        "flex-1 p-6 rounded-3xl border transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-1",
                                        event.status === 'active'
                                            ? "bg-white border-primary-500/20 shadow-xl shadow-primary-500/5 hover:border-primary-500/40"
                                            : "bg-white/50 border-slate-100/50 hover:bg-white hover:border-slate-200"
                                    )}>
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <span className={cn(
                                                        "px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border",
                                                        event.color === 'primary' ? "bg-primary-50 text-primary-600 border-primary-100/50" :
                                                            event.color === 'amber' ? "bg-amber-50 text-amber-600 border-amber-100/50" :
                                                                event.color === 'emerald' ? "bg-emerald-50 text-emerald-600 border-emerald-100/50" :
                                                                    "bg-sky-50 text-sky-600 border-sky-100/50"
                                                    )}>
                                                        {event.code}
                                                    </span>
                                                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-[0.2em]">{event.type}</span>
                                                </div>
                                                <h3 className="text-xl font-semibold text-slate-800 leading-none tracking-tight uppercase group-hover:text-primary-600 transition-colors">
                                                    {event.title}
                                                </h3>
                                                <div className="flex flex-wrap items-center gap-5">
                                                    <span className="flex items-center gap-2 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                                                        <Clock size={12} className="text-slate-400" /> {event.duration}
                                                    </span>
                                                    <span className="flex items-center gap-2 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                                                        <MapPin size={12} className="text-slate-400" /> {event.venue}
                                                    </span>
                                                </div>
                                            </div>

                                            {event.status === 'active' ? (
                                                <button className="h-12 px-6 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-primary-500/20 transition-all flex items-center justify-center gap-2 group/btn">
                                                    OPEN NODE <Zap size={12} className="group-hover/btn:fill-current" />
                                                </button>
                                            ) : (
                                                <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-primary-50 group-hover:text-primary-500 transition-colors">
                                                    <Target size={20} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side: Meta Info */}
                <div className="lg:col-span-4 space-y-10">
                    {/* Activity Status */}
                    <div className="space-y-6 px-2">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-5 bg-slate-900/80 rounded-full" />
                            <h3 className="text-lg font-semibold text-slate-900 uppercase tracking-tight">Sync Summary</h3>
                        </div>
                        <div className="bento-card !p-8 space-y-6">
                            {[
                                { label: "Scheduled", value: "08", unit: "Nodes" },
                                { label: "Synchronized", value: "02", unit: "Slots" },
                                { label: "Efficiency", value: "94", unit: "Percent" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between group">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                                        <p className="text-[8px] font-medium text-slate-300 uppercase tracking-[0.2em] mt-1">Daily Protocol Registry</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-slate-800 tracking-tighter tabular-nums">{item.value}</p>
                                        <p className="text-[8px] font-bold text-primary-500 uppercase tracking-widest">{item.unit}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Tips/AI Insight */}
                    <div className="bg-primary-500 rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-primary-500/20 mx-2">
                        <div className="relative z-10 space-y-6">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                                <Sparkles size={24} />
                            </div>
                            <div className="space-y-3">
                                <h4 className="text-xl font-semibold uppercase tracking-tight leading-tight">Optimization Protocol</h4>
                                <p className="text-[11px] text-primary-100 font-medium leading-relaxed opacity-80">
                                    Temporal analysis suggests relocating 2h session nodes to the morning cycle for maximum cognitive efficiency.
                                </p>
                            </div>
                            <button className="w-full h-12 bg-white text-primary-500 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95">
                                ANALYZE FLOW
                            </button>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
                    </div>
                </div>
            </div>
        </div>
    );
}
