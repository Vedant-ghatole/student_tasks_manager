"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";

export default function TeacherView() {
    const { user } = useAuth();

    const quickStats = [
        { label: "Pending Grading", value: "24", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", bg: "bg-orange-50 text-orange-600" },
        { label: "Active Quizzes", value: "3", icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z", bg: "bg-indigo-50 text-indigo-600" },
        { label: "Avg Attendance", value: "92%", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z", bg: "bg-emerald-50 text-emerald-600" },
        { label: "New Questions", value: "11", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", bg: "bg-blue-50 text-blue-600" }
    ];

    const gradingQueue = [
        { student: "Alex Johnson", assignment: "React Middleware Project", submitted: "2 hours ago", status: "needs_review" },
        { student: "Sarah Smith", assignment: "Database Schema Design", submitted: "5 hours ago", status: "needs_review" },
        { student: "Michael Chen", assignment: "API Integration", submitted: "1 day ago", status: "late_submission" },
    ];

    const alerts = [
        { type: "attendance", message: "3 students have missed over 3 consecutive classes in Web Dev.", priority: "high" },
        { type: "performance", message: "Class average for 'OS Mid-Term' dropped by 12%.", priority: "medium" },
    ];

    return (
        <div className="space-y-6 animate-fade-in-up">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold tracking-widest uppercase mb-3 text-slate-200">
                        👨‍🏫 Instructor Portal
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold mb-2 tracking-tight">
                        Welcome back, Professor <span className="text-primary-400">{user?.name?.split(' ')[0] || 'Teacher'}</span>
                    </h1>
                    <p className="text-slate-300 max-w-lg text-sm">Review assignments, monitor class performance, and manage your courses.</p>
                </div>
                {/* Decorative BG */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {quickStats.map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 card-hover flex flex-col items-center justify-center text-center">
                        <div className={`p-3 rounded-xl ${stat.bg} mb-3`}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon}></path></svg>
                        </div>
                        <p className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">{stat.value}</p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Col: Grading Queue */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 card-hover">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                Priority Grading Queue
                            </h2>
                            <Link href="/dashboard/assignments" className="text-xs font-bold text-primary-600 hover:text-primary-700">View All</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-slate-700">
                                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Student</th>
                                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Assignment</th>
                                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Submitted</th>
                                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                                    {gradingQueue.map((item, i) => (
                                        <tr key={i} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="py-3 pr-4 font-semibold text-sm text-slate-800 dark:text-slate-200">{item.student}</td>
                                            <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400">{item.assignment}</td>
                                            <td className="py-3 px-4">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${item.status === 'late_submission' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                                    }`}>
                                                    {item.submitted}
                                                </span>
                                            </td>
                                            <td className="py-3 pl-4 text-right">
                                                <button className="text-xs font-bold text-primary-600 hover:text-white hover:bg-primary-600 px-3 py-1.5 rounded-lg border border-primary-200 hover:border-transparent transition-colors">
                                                    Grade
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Class Insights */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 card-hover">
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                            Exam Performance Trends
                        </h2>
                        {/* Placeholder CSS Graph for Teacher */}
                        <div className="h-40 flex items-end gap-2 px-2">
                            {[65, 72, 68, 85, 82].map((val, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center group">
                                    <div className="opacity-0 group-hover:opacity-100 text-[10px] font-bold text-indigo-600 mb-1 transition-opacity">{val}%</div>
                                    <div className="w-full max-w-[40px] bg-slate-100 dark:bg-slate-700 rounded-t-lg flex flex-col justify-end overflow-hidden h-full relative">
                                        <div className="w-full bg-indigo-500 group-hover:bg-indigo-400 transition-colors" style={{ height: `${val}%` }}></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2 font-medium">Quiz {i + 1}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Col: Alerts & Actions */}
                <div className="space-y-6">
                    {/* Action Needed Alerts */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-rose-100 dark:border-rose-900/50 p-5 card-hover relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                            Action Needed Alerts
                        </h3>
                        <div className="space-y-3">
                            {alerts.map((alert, i) => (
                                <div key={i} className="bg-rose-50 dark:bg-rose-900/20 text-rose-800 dark:text-rose-300 p-3 rounded-xl text-xs font-medium flex gap-3 items-start">
                                    <span className="text-base mt-0.5">{alert.type === 'attendance' ? '👥' : '📉'}</span>
                                    <p leading-relaxed>{alert.message}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Tools */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 card-hover">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Teacher Tools</h3>
                        <div className="space-y-2">
                            <button className="w-full text-left px-4 py-3 bg-slate-50 dark:bg-slate-900 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-slate-700 dark:text-slate-300 hover:text-primary-700 dark:hover:text-primary-400 rounded-xl text-sm font-bold transition-colors flex items-center gap-3">
                                <span className="p-1.5 bg-white dark:bg-slate-800 rounded-lg shadow-sm">📝</span> Create Assignment
                            </button>
                            <button className="w-full text-left px-4 py-3 bg-slate-50 dark:bg-slate-900 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-slate-700 dark:text-slate-300 hover:text-primary-700 dark:hover:text-primary-400 rounded-xl text-sm font-bold transition-colors flex items-center gap-3">
                                <span className="p-1.5 bg-white dark:bg-slate-800 rounded-lg shadow-sm">📢</span> Post Announcement
                            </button>
                            <button className="w-full text-left px-4 py-3 bg-slate-50 dark:bg-slate-900 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-slate-700 dark:text-slate-300 hover:text-primary-700 dark:hover:text-primary-400 rounded-xl text-sm font-bold transition-colors flex items-center gap-3">
                                <span className="p-1.5 bg-white dark:bg-slate-800 rounded-lg shadow-sm">📊</span> Generate Report
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
