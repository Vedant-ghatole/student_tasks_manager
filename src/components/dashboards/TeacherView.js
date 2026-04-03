"use client";

import { useAuth } from "@/components/AuthProvider";
import Link from "next/link";
import { GraduationCap, TrendingDown, ClipboardEdit, Megaphone, BarChart } from "lucide-react";

export default function TeacherView() {
    const { user } = useAuth();

    const quickStats = [
        { label: "PENDING GRADING", value: "24", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />, color: "text-orange-500 border-orange-200", bg: "bg-orange-50" },
        { label: "ACTIVE QUIZZES", value: "3", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />, color: "text-blue-500 border-blue-200", bg: "bg-blue-50" },
        { label: "NEW QUESTIONS", value: "11", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />, color: "text-blue-500 border-blue-200", bg: "bg-blue-50" }
    ];

    const gradingQueue = [
        { student: "Alex Johnson", assignment: "React Middleware Project", submitted: "2 hours ago", dueColor: "bg-orange-100 text-orange-800" },
        { student: "Sarah Smith", assignment: "Database Schema Design", submitted: "5 hours ago", dueColor: "bg-orange-100 text-orange-800" },
        { student: "Michael Chen", assignment: "API Integration", submitted: "1 day ago", dueColor: "bg-red-100 text-red-800" },
    ];

    const alerts = [
        { type: "performance", message: "Class average for 'OS Mid-Term' dropped by 12%.", highlight: "OS Mid-term" },
    ];

    return (
        <div className="space-y-6 sm:space-y-8 animate-fade-in-up pb-12">
            
            {/* Header Banner */}
            <div className="bg-[#131A2D] dark:bg-[#0B1120] rounded-[2rem] p-8 sm:p-12 relative overflow-hidden flex flex-col justify-center shadow-xl shadow-slate-200/50 dark:shadow-none min-h-[220px]">
                <div className="relative z-10 w-full max-w-2xl">
                    <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/50 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest text-slate-300 uppercase mb-6 shadow-sm">
                        <GraduationCap className="w-4 h-4 text-blue-400" /> INSTRUCTOR PORTAL
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                        Welcome back, Professor <span className="text-blue-400">{user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'Teacher'}</span>
                    </h1>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed">
                        Review assignments, monitor class performance, and manage your courses.
                    </p>
                </div>
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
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
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6 sm:space-y-8">
                    
                    {/* Priority Grading Queue */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                Priority Grading Queue
                            </h3>
                            <Link href="/dashboard/assignments" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 pr-2">View All</Link>
                        </div>

                        {/* Table Header */}
                        <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-slate-50 dark:border-slate-700/50 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest px-2">
                            <div className="col-span-3">Student</div>
                            <div className="col-span-4">Assignment</div>
                            <div className="col-span-3 text-center">Submitted</div>
                            <div className="col-span-2 text-right">Action</div>
                        </div>

                        {/* List */}
                        <div className="space-y-3 sm:space-y-0 sm:divide-y divide-slate-50 dark:divide-slate-700/50 pt-3">
                            {gradingQueue.map((item, i) => (
                                <div key={i} className="flex flex-col sm:grid sm:grid-cols-12 gap-3 sm:gap-4 items-start sm:items-center py-4 px-2 hover:bg-slate-50 dark:hover:bg-slate-700/20 rounded-xl transition-colors">
                                    <div className="sm:col-span-3 text-[13px] font-bold text-slate-800 dark:text-slate-200">{item.student}</div>
                                    <div className="sm:col-span-4 text-[13px] font-medium text-slate-500 truncate">{item.assignment}</div>
                                    <div className="sm:col-span-3 flex sm:justify-center">
                                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md whitespace-nowrap ${item.dueColor} dark:opacity-90`}>
                                            {item.submitted}
                                        </span>
                                    </div>
                                    <div className="sm:col-span-2 flex justify-end w-full sm:w-auto mt-2 sm:mt-0">
                                        <button className="px-5 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 rounded-full hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors w-full sm:w-auto flex items-center justify-center">
                                            Grade
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Class Performance Trends */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zM9 9a2 2 0 012-2h2a2 2 0 012 2v10M3 19a2 2 0 002 2h14a2 2 0 002-2M21 5H3"></path></svg>
                                Exam Performance Trends
                            </h3>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 dark:bg-slate-700/50 px-2.5 py-1 rounded-md">Last 5 Quizzes</span>
                        </div>
                        <div className="flex items-end justify-between gap-2 h-40 px-2 mt-4">
                            {[
                                { quiz: 'Quiz 1', val: 65, max: 100 },
                                { quiz: 'Quiz 2', val: 72, max: 100 },
                                { quiz: 'Quiz 3', val: 68, max: 100 },
                                { quiz: 'Quiz 4', val: 85, max: 100 },
                                { quiz: 'Quiz 5', val: 82, max: 100 },
                            ].map((stat, i) => (
                                <div key={i} className="flex flex-col items-center flex-1 h-full relative group">
                                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 text-xs font-semibold text-blue-600 dark:text-blue-400 transition-opacity bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded">
                                        {stat.val}%
                                    </div>
                                    <div className="w-full max-w-[36px] bg-slate-50 dark:bg-slate-700/30 rounded-t-lg relative flex flex-col justify-end" style={{ height: '100%' }}>
                                        <div
                                            className="w-full bg-slate-200 dark:bg-slate-600 rounded-t-lg transition-all group-hover:bg-blue-500 dark:group-hover:bg-blue-500 cursor-pointer"
                                            style={{ height: `${(stat.val / stat.max) * 100}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-[11px] font-bold text-slate-400 mt-4 uppercase whitespace-nowrap hidden sm:block">{stat.quiz}</p>
                                    <p className="text-[11px] font-bold text-slate-400 mt-4 uppercase sm:hidden">Q{i + 1}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Right Column */}
                <div className="space-y-6 sm:space-y-8">
                    
                    {/* Action Needed Alerts */}
                    <div className="bg-[#FFF8F8] dark:bg-red-900/10 rounded-[2rem] border border-t-4 border-slate-100 border-t-red-500 dark:border-red-900/30 dark:border-t-red-500 p-6 sm:p-8 shadow-sm">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-3 mb-6">
                            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                            Action Needed Alerts
                        </h3>
                        {alerts.length > 0 ? (
                            <div className="bg-[#FFEAEA] dark:bg-red-900/20 px-5 py-4 rounded-xl flex items-start gap-4">
                                <TrendingDown className="w-5 h-5 text-red-500" />
                                <p className="text-[12px] font-medium text-red-800 dark:text-red-300 leading-relaxed">
                                    Class average for <span className="font-extrabold">'{alerts[0].highlight}'</span> dropped by 12%.
                                </p>
                            </div>
                        ) : (
                            <p className="text-xs text-slate-500 text-center py-4 font-medium">No alerts currently.</p>
                        )}
                    </div>

                    {/* Teacher Tools */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm text-sm">
                        <h3 className="font-extrabold text-slate-900 dark:text-white mb-6">Teacher Tools</h3>
                        <div className="space-y-3.5">
                            {[
                                { name: "Create Assignment", href: "/dashboard/assignments/new", icon: <ClipboardEdit className="w-5 h-5" /> },
                                { name: "Post Announcement", href: "/dashboard/announcements/new", icon: <Megaphone className="w-5 h-5" /> },
                                { name: "Generate Report", href: "/dashboard/reports", icon: <BarChart className="w-5 h-5" /> },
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
