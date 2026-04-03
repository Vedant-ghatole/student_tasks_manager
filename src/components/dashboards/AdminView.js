"use client";

import { useAuth } from "@/components/AuthProvider";
import Link from "next/link";
import { Settings, User, BookOpen, Shield, CreditCard } from "lucide-react";

export default function AdminView() {
    const { user } = useAuth();

    const metrics = [
        { label: "Total Students", value: "2,450", trend: "+12%", bg: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" },
        { label: "Active Faculty", value: "184", trend: "+2%", bg: "bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400" },
        { label: "Platform Uptime", value: "99.9%", trend: "Stable", bg: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400" },
        { label: "Support Tickets", value: "14", trend: "-5%", bg: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400" }
    ];

    return (
        <div className="space-y-6 animate-fade-in-up">
            {/* Header */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-black rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold tracking-widest uppercase mb-3 text-slate-300">
                        <Settings className="w-3.5 h-3.5" /> System Administration
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold mb-2 tracking-tight">
                        Institution Overview
                    </h1>
                    <p className="text-slate-400 max-w-lg text-sm">Monitor platform health, manage users, and review structural analytics.</p>
                </div>
                {/* Decorative BG */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>

            {/* Institution Health Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {metrics.map((m, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 card-hover flex flex-col">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">{m.label}</span>
                        <div className="flex items-end justify-between mt-auto">
                            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{m.value}</span>
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${m.bg}`}>{m.trend}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* System Logs */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 card-hover">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        Recent System Logs
                    </h2>
                    <div className="space-y-3 font-mono text-[10px] sm:text-xs">
                        <div className="flex gap-3 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700 pb-2">
                            <span className="text-emerald-500 font-bold">[INFO]</span>
                            <span>10:45 AM</span>
                            <span className="truncate">Automated DB backup completed successfully</span>
                        </div>
                        <div className="flex gap-3 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700 pb-2">
                            <span className="text-amber-500 font-bold">[WARN]</span>
                            <span>09:12 AM</span>
                            <span className="truncate">High latency detected on Quiz module</span>
                        </div>
                        <div className="flex gap-3 text-slate-600 dark:text-slate-400">
                            <span className="text-emerald-500 font-bold">[INFO]</span>
                            <span>08:30 AM</span>
                            <span className="truncate">New faculty batch import (45 users)</span>
                        </div>
                    </div>
                    <button className="mt-4 w-full text-center text-xs font-bold text-primary-600 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
                        View Full Logs
                    </button>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 card-hover">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Admin Quick Links</h2>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl text-left hover:ring-2 ring-primary-500/50 transition-all border border-slate-200 dark:border-slate-700">
                            <User className="w-6 h-6 mb-2 text-slate-700 dark:text-slate-300" />
                            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">Manage Users</span>
                        </button>
                        <button className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl text-left hover:ring-2 ring-primary-500/50 transition-all border border-slate-200 dark:border-slate-700">
                            <BookOpen className="w-6 h-6 mb-2 text-slate-700 dark:text-slate-300" />
                            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">Course Catalog</span>
                        </button>
                        <button className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl text-left hover:ring-2 ring-primary-500/50 transition-all border border-slate-200 dark:border-slate-700">
                            <Shield className="w-6 h-6 mb-2 text-slate-700 dark:text-slate-300" />
                            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">Security Policies</span>
                        </button>
                        <button className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl text-left hover:ring-2 ring-primary-500/50 transition-all border border-slate-200 dark:border-slate-700">
                            <CreditCard className="w-6 h-6 mb-2 text-slate-700 dark:text-slate-300" />
                            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">Billing & Quotas</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
