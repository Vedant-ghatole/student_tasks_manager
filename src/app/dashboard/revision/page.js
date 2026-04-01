"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function RevisionPage() {
    const { user } = useAuth();
    const [isWhiteboardActive, setIsWhiteboardActive] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState(null);

    const activeRooms = [
        { id: "1", title: "OS Final Exam Prep", host: "Prof. Smith", participants: 42, tags: ["Operating Systems", "Live Q&A"] },
        { id: "2", title: "DSA Mid-Term Review", host: "Varun (CR)", participants: 18, tags: ["Data Structures", "Peer session"] },
    ];

    return (
        <div className="animate-fade-in-up space-y-6 flex flex-col h-[calc(100vh-6rem)] relative">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Live Revision & Whiteboard</h1>
                <p className="text-sm text-slate-500 mt-1">Join interactive study sessions or start your own collaborative whiteboard.</p>
            </div>

            {/* Active Sessions List (if not in a room) */}
            {!selectedRoom ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Active Sessions Right Now 🔴</h2>
                            <button className="text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors">Refresh</button>
                        </div>

                        {activeRooms.map(room => (
                            <div key={room.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-rose-100 dark:border-rose-900/30 card-hover flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                                <div>
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">{room.title}</h3>
                                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                                        <span className="flex items-center gap-1"><span className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[8px]">👤</span> {room.host}</span>
                                        <span className="flex items-center gap-1 text-rose-500 font-medium">🔴 {room.participants} tuned in</span>
                                    </div>
                                    <div className="flex gap-2">
                                        {room.tags.map(tag => (
                                            <span key={tag} className="text-[10px] font-bold bg-slate-100 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded capitalize">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <button onClick={() => setSelectedRoom(room)} className="btn-primary py-2 px-6 whitespace-nowrap self-stretch sm:self-auto flex items-center justify-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                                    Join Room
                                </button>
                            </div>
                        ))}

                        <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-center mt-6">
                            <span className="text-3xl mb-3 block">✏️</span>
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Start a Collaborative Whiteboard</h3>
                            <p className="text-xs text-slate-500 mt-1 mb-4">Invite classmates to draw, plan, and revise together in real-time.</p>
                            <button onClick={() => setSelectedRoom({ id: "new", title: "New Collaborative Session" })} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-300 rounded-xl hover:shadow-md transition-all">
                                + Create Session
                            </button>
                        </div>
                    </div>

                    {/* Schedule / Upcoming */}
                    <div className="space-y-4">
                        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Upcoming Revisions 📅</h3>
                            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
                                {[
                                    { time: "Today, 6 PM", title: "DBMS SQL Queries", host: "Prof. Alan" },
                                    { time: "Tomorrow, 8 PM", title: "Web Dev Project Help", host: "CR" },
                                ].map((sess, i) => (
                                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                        <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700 text-slate-500 group-[.is-active]:bg-emerald-500 group-[.is-active]:text-emerald-50 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow"></div>
                                        <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-white dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm ml-2 md:ml-0">
                                            <div className="flex items-center justify-between flex-col md:flex-row">
                                                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">{sess.title}</h4>
                                                <time className="text-[9px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">{sess.time}</time>
                                            </div>
                                            <div className="text-[10px] text-slate-500 mt-1">Host: {sess.host}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* Live Whiteboard Workspace View */
                <div className="flex-1 bg-slate-900 rounded-3xl overflow-hidden relative flex flex-col shadow-2xl animate-fade-in-up">
                    {/* Header bar */}
                    <div className="h-14 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-4">
                        <div className="flex items-center gap-3">
                            <span className="flex items-center justify-center w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                            <span className="text-white font-bold text-sm tracking-wide">{selectedRoom.title}</span>
                            <span className="text-slate-400 text-xs px-2 border-l border-slate-700">{selectedRoom.participants || 1} Participant{(selectedRoom.participants || 1) !== 1 && 's'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors" title="Settings">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            </button>
                            <button onClick={() => setSelectedRoom(null)} className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-lg transition-colors">
                                Leave Room
                            </button>
                        </div>
                    </div>

                    {/* Main Workspace Area (Mock Whiteboard Grid) */}
                    <div className="flex-1 relative bg-[#0f172a]" style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '30px 30px' }}>

                        {/* Mock user cursors / drawn elements */}
                        <div className="absolute top-1/4 left-1/3">
                            <div className="w-[300px] h-[150px] border-2 border-emerald-500/50 bg-emerald-500/10 rounded-xl p-4 transform -rotate-2">
                                <h4 className="text-emerald-400 font-bold mb-2">Memory Architecture</h4>
                                <div className="space-y-2">
                                    <div className="h-4 w-3/4 bg-emerald-500/30 rounded"></div>
                                    <div className="h-4 w-1/2 bg-emerald-500/20 rounded"></div>
                                    <div className="h-4 w-full bg-emerald-500/10 rounded"></div>
                                </div>
                            </div>
                            {/* Cursor */}
                            <div className="absolute -bottom-4 -right-4 flex items-center">
                                <svg className="w-5 h-5 text-emerald-400 transform -rotate-12" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                                <span className="bg-emerald-500 text-white text-[9px] px-1.5 rounded uppercase font-bold tracking-wider relative -left-1">Prof. Smith</span>
                            </div>
                        </div>

                        {/* Whiteboard Toolbar Floating */}
                        <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-slate-800/90 backdrop-blur border border-slate-700 p-2 rounded-2xl flex flex-col gap-2 shadow-xl">
                            {['Pointer', 'Pen', 'Shapes', 'Text', 'Image', 'Eraser'].map((tool, i) => (
                                <button key={i} className={`p-2.5 rounded-xl transition-colors ${i === 1 ? 'bg-primary-500 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`} title={tool}>
                                    {/* Mock generic icons */}
                                    <div className="w-4 h-4 rounded-full border-2 border-current"></div>
                                </button>
                            ))}
                        </div>

                        {/* Video Bubbles Floating */}
                        <div className="absolute top-6 right-6 flex flex-col gap-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-32 h-20 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden relative shadow-lg group cursor-pointer hover:border-primary-500 transition-colors">
                                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                                        <span className="text-2xl opacity-50">👤</span>
                                    </div>
                                    {i === 1 && <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 border border-slate-800"></div>}
                                    <div className="absolute bottom-1 right-1 left-1 bg-black/50 backdrop-blur-sm rounded text-[8px] text-white px-1.5 py-0.5 font-medium flex justify-between">
                                        Participant {i}
                                        {i === 2 && <span>🔇</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
