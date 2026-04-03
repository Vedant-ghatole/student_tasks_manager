"use client";

import { useAuth } from "@/components/AuthProvider";
import Link from "next/link";
import { Megaphone, Calendar, BarChart, Users, MessageSquare } from "lucide-react";

export default function CRView() {
    const { user } = useAuth();

    const quickStats = [
        { label: "ANNOUNCEMENTS", value: "14", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />, color: "text-emerald-500 border-emerald-200", bg: "bg-emerald-50" },
        { label: "PENDING REQUESTS", value: "7", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />, color: "text-orange-500 border-orange-200", bg: "bg-orange-50" },
        { label: "UPCOMING EVENTS", value: "2", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />, color: "text-teal-500 border-teal-200", bg: "bg-teal-50" }
    ];

    return (
        <div className="space-y-6 sm:space-y-8 animate-fade-in-up pb-12">
            {/* Header Banner */}
            <div className="bg-[#131A2D] dark:bg-[#0B1120] rounded-[2rem] p-8 sm:p-12 relative overflow-hidden flex flex-col justify-center shadow-xl shadow-slate-200/50 dark:shadow-none min-h-[220px]">
                <div className="relative z-10 w-full max-w-2xl">
                    <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/50 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest text-slate-300 uppercase mb-6 shadow-sm">
                        <Megaphone className="w-4 h-4 text-emerald-400" /> CR PORTAL
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                        Class Representative: <span className="text-emerald-400">{user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'CR'}</span>
                    </h1>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed">
                        Manage announcements, upcoming events, and coordinate with faculty.
                    </p>
                </div>
                {/* Decorative BG */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            </div>

            {/* Essential Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {quickStats.map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center text-center shadow-lg shadow-slate-100/50 dark:shadow-none hover:-translate-y-1 transition-transform">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-5 ${stat.bg} ${stat.color} border-2 dark:border-opacity-10 dark:bg-opacity-10`}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">{stat.icon}</svg>
                        </div>
                        <span className="text-[2.5rem] font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight leading-none">{stat.value}</span>
                        <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 mt-1 uppercase tracking-widest">{stat.label}</span>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

                {/* Left Column (2 cols) */}
                <div className="lg:col-span-2 space-y-6 sm:space-y-8">
                    {/* Announcement Creator */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
                            Create Announcement
                        </h3>
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-[10px] font-extrabold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-widest">Title</label>
                                <input type="text" placeholder="e.g., Guest Lecture Tomorrow" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-[13px] font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400 outline-none" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-extrabold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-widest">Target Audience</label>
                                <select className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-[13px] font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-900 dark:text-white appearance-none outline-none">
                                    <option>Entire Batch</option>
                                    <option>Section A</option>
                                    <option>Section B</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-extrabold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-widest">Message</label>
                                <textarea rows="4" placeholder="Write the announcement details here..." className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-[13px] font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400 resize-none outline-none"></textarea>
                            </div>
                            <button type="submit" className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-teal-500/30 transition-all duration-300 active:scale-[0.98]">
                                Post Announcement
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6 sm:space-y-8">
                    {/* Pending Requests */}
                    <div className="bg-[#FFF8F8] dark:bg-orange-900/10 rounded-[2rem] border border-t-4 border-slate-100 border-t-orange-500 dark:border-orange-900/30 dark:border-t-orange-500 p-6 sm:p-8 shadow-sm">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-3 mb-6">
                            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                            Pending Requests
                        </h3>
                        <div className="bg-[#FFF4EA] dark:bg-orange-900/20 px-5 py-4 rounded-xl flex items-start gap-4">
                            <Calendar className="w-5 h-5 text-orange-500" />
                            <div className="flex-1">
                                <p className="text-[12px] font-bold text-orange-900 dark:text-orange-300 leading-relaxed">
                                    Reschedule Request
                                </p>
                                <p className="text-[11px] font-medium text-orange-800/80 dark:text-orange-400 mt-1">
                                    2 pending student requests for DB Deadline.
                                </p>
                                <button className="mt-4 px-4 py-2 bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-300 text-xs font-bold rounded-lg hover:bg-orange-200 dark:hover:bg-orange-800/60 transition-colors w-full">
                                    Review
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CR Tools */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm text-sm">
                        <h3 className="font-extrabold text-slate-900 dark:text-white mb-6">CR Tools</h3>
                        <div className="space-y-3.5">
                            {[
                                { name: "Poll Students", href: "/dashboard/polls", icon: <BarChart className="w-5 h-5" /> },
                                { name: "Schedule Meet", href: "/dashboard/meetings/new", icon: <Users className="w-5 h-5" /> },
                                { name: "Submit Feedback", href: "/dashboard/feedback", icon: <MessageSquare className="w-5 h-5" /> },
                            ].map((tool, i) => (
                                <Link key={i} href={tool.href}
                                    className="flex items-center gap-4 py-4 px-5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors w-full border border-transparent hover:border-slate-200 dark:hover:border-slate-600">
                                    <div className="w-6 h-6 flex items-center justify-center text-lg">
                                        {tool.icon}
                                    </div>
                                    <span className="text-[13.5px] font-bold text-slate-800 dark:text-slate-200">{tool.name}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
