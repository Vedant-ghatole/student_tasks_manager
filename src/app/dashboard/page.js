"use client";

import { useAuth } from "@/components/AuthProvider";
import { useGamification } from "@/components/GamificationProvider";
import { useEffect, useState } from "react";
import Link from "next/link";
import TeacherView from "@/components/dashboards/TeacherView";
import CRView from "@/components/dashboards/CRView";
import AdminView from "@/components/dashboards/AdminView";
import { GraduationCap, TrendingDown, ClipboardEdit, Sparkles, Hourglass } from "lucide-react";

const QUOTES = [
    { text: "The beautiful thing about learning is that nobody can take it away from you.", author: "B.B. King" },
    { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "The mind is not a vessel to be filled, but a fire to be kindled.", author: "Plutarch" },
];

export default function Dashboard() {
    const { user } = useAuth();
    const { streak } = useGamification();
    const [greeting, setGreeting] = useState("");
    const [currentDate, setCurrentDate] = useState("");
    const [tasksDone, setTasksDone] = useState(0);

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good morning");
        else if (hour < 18) setGreeting("Good afternoon");
        else setGreeting("Good evening");
        setCurrentDate(new Date().toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        }));
    }, []);

    useEffect(() => {
        if (user?.uid) {
            try {
                const saved = localStorage.getItem(`todo_groups_${user.uid}`);
                if (saved) {
                    const groups = JSON.parse(saved);
                    const completedGroup = groups.find(g => g.id === "completed");
                    if (completedGroup && completedGroup.tasks) {
                        setTasksDone(completedGroup.tasks.length);
                    }
                }
            } catch (e) {
                console.error("Failed to load completed tasks", e);
            }
        }
    }, [user]);

    // Mock data for performance
    const weakSubjects = ["OS Mid-term"];
    const activeCourses = 5;

    if (user?.role === 'teacher' || user?.role === 'professor') return <TeacherView />;
    if (user?.role === 'cr' || user?.role === 'representative') return <CRView />;
    if (user?.role === 'admin') return <AdminView />;

    const priorityTasks = [
        { subject: "React Middleware", title: "Project Setup", due: "2 hours ago", dueColor: "bg-orange-100 text-orange-800" },
        { subject: "Database Schema", title: "Design phase", due: "5 hours ago", dueColor: "bg-orange-100 text-orange-800" },
        { subject: "API Integration", title: "Endpoints test", due: "1 day ago", dueColor: "bg-red-100 text-red-800" },
    ];

    return (
        <div className="space-y-6 sm:space-y-8 animate-fade-in-up max-w-[1200px] mx-auto pb-12">

            {/* Header Banner */}
            <div className="bg-[#131A2D] dark:bg-[#0B1120] rounded-[2rem] p-8 sm:p-12 relative overflow-hidden flex flex-col justify-center shadow-xl shadow-slate-200/50 dark:shadow-none min-h-[220px]">
                <div className="relative z-10 w-full max-w-2xl">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/50 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest text-slate-300 uppercase mb-6 shadow-sm">
                        <GraduationCap className="w-4 h-4 text-blue-400" /> STUDENT PORTAL
                    </div>
                    {/* Welcome Text */}
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                        Welcome back, <span className="text-blue-400">{user?.email?.split('@')[0] || 'Student'}</span>
                    </h1>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed">
                        Review assignments, monitor your performance, and manage your courses.
                    </p>
                </div>
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            </div>

            {/* Essential Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                    { label: "TASKS COMPLETED", value: tasksDone.toString(), icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2v5m-8-2l2 2 4-4" />, color: "text-orange-500 border-orange-200", bg: "bg-orange-50" },
                    { label: "ACTIVE COURSES", value: activeCourses.toString(), icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />, color: "text-blue-500 border-blue-200", bg: "bg-blue-50" },
                    { label: "STUDY STREAK", value: `${streak} DAYS`, icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />, color: "text-blue-500 border-blue-200", bg: "bg-blue-50" },
                ].map((stat, i) => (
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
                    
                    {/* Priority Task Queue */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                Priority Task Queue
                            </h3>
                            <Link href="/dashboard/todo" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 pr-2">View All</Link>
                        </div>

                        {/* Table Header */}
                        <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-slate-50 dark:border-slate-700/50 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest px-2">
                            <div className="col-span-3">Course</div>
                            <div className="col-span-4">Assignment</div>
                            <div className="col-span-3 text-center">Submitted</div>
                            <div className="col-span-2 text-right">Action</div>
                        </div>

                        {/* List */}
                        <div className="space-y-3 sm:space-y-0 sm:divide-y divide-slate-50 dark:divide-slate-700/50 pt-3">
                            {priorityTasks.map((item, i) => (
                                <div key={i} className="flex flex-col sm:grid sm:grid-cols-12 gap-3 sm:gap-4 items-start sm:items-center py-4 px-2 hover:bg-slate-50 dark:hover:bg-slate-700/20 rounded-xl transition-colors">
                                    <div className="sm:col-span-3 text-[13px] font-bold text-slate-800 dark:text-slate-200">{item.subject}</div>
                                    <div className="sm:col-span-4 text-[13px] font-medium text-slate-500 truncate">{item.title}</div>
                                    <div className="sm:col-span-3 flex sm:justify-center">
                                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md whitespace-nowrap ${item.dueColor} dark:opacity-90`}>
                                            {item.due}
                                        </span>
                                    </div>
                                    <div className="sm:col-span-2 flex justify-end w-full sm:w-auto mt-2 sm:mt-0">
                                        <button className="px-5 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 rounded-full hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors w-full sm:w-auto flex items-center justify-center">
                                            Start
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Study Performance Trends */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg>
                                Study Performance Trends
                            </h3>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 dark:bg-slate-700/50 px-2.5 py-1 rounded-md">Last 7 Days</span>
                        </div>
                        <div className="flex items-end justify-between gap-2 h-40 px-2 mt-4">
                            {[
                                { day: 'Mon', hours: 2, max: 8 },
                                { day: 'Tue', hours: 4.5, max: 8 },
                                { day: 'Wed', hours: 3, max: 8 },
                                { day: 'Thu', hours: 6, max: 8 },
                                { day: 'Fri', hours: 1, max: 8 },
                                { day: 'Sat', hours: 5, max: 8 },
                                { day: 'Sun', hours: 7, max: 8 },
                            ].map((stat, i) => (
                                <div key={i} className="flex flex-col items-center flex-1 h-full relative group">
                                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 text-xs font-semibold text-blue-600 dark:text-blue-400 transition-opacity bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded">
                                        {stat.hours}h
                                    </div>
                                    <div className="w-full max-w-[36px] bg-slate-50 dark:bg-slate-700/30 rounded-t-lg relative flex flex-col justify-end" style={{ height: '100%' }}>
                                        <div
                                            className="w-full bg-slate-200 dark:bg-slate-600 rounded-t-lg transition-all group-hover:bg-blue-500 dark:group-hover:bg-blue-500 cursor-pointer"
                                            style={{ height: `${(stat.hours / stat.max) * 100}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-[11px] font-bold text-slate-400 mt-4 uppercase">{stat.day}</p>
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
                        {weakSubjects.length > 0 ? (
                            <div className="bg-[#FFEAEA] dark:bg-red-900/20 px-5 py-4 rounded-xl flex items-start gap-4">
                                <TrendingDown className="w-5 h-5 text-red-500" />
                                <p className="text-[12px] font-medium text-red-800 dark:text-red-300 leading-relaxed">
                                    Class average for <span className="font-extrabold">'{weakSubjects.join(", ")}'</span> dropped by 12%.
                                </p>
                            </div>
                        ) : (
                            <p className="text-xs text-slate-500 text-center py-4 font-medium">No alerts currently.</p>
                        )}
                    </div>

                    {/* Student Tools */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 p-6 sm:p-8 shadow-sm text-sm">
                        <h3 className="font-extrabold text-slate-900 dark:text-white mb-6">Student Tools</h3>
                        <div className="space-y-3.5">
                            {[
                                { name: "Take Practice Quiz", href: "/dashboard/quizzes", actionId: "take-quiz", icon: <ClipboardEdit className="w-5 h-5" /> },
                                { name: "Ask Student AI", href: "#", actionId: "ask-ai", icon: <Sparkles className="w-5 h-5" /> },
                                { name: "Start Focus Timer", href: "/dashboard/focus", actionId: "start-focus", icon: <Hourglass className="w-5 h-5" /> },
                            ].map((tool, i) => (
                                <Link key={i} href={tool.href}
                                    onClick={(e) => {
                                        if (tool.actionId === 'ask-ai') {
                                            e.preventDefault();
                                            window.dispatchEvent(new Event('open-ai-drawer'));
                                        }
                                    }}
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
