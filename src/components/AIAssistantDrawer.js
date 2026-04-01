"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { useNotes } from "@/components/NotesProvider";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Mermaid from '@/components/Mermaid';

// Smart AI responses based on keywords, structured format: Simple, Detailed, Diagram, Notes, Exam Tips, Questions
function generateAIResponse(message, role) {
    const msg = message.toLowerCase();

    if (msg.includes("array")) {
        return {
            content: "Here is a complete breakdown of Arrays.",
            structured: {
                simple: "An array is like a row of lockers side-by-side, numbered from 0 onwards, where you can store things of the same type.",
                detailed: "An **array** is a collection of elements stored at contiguous memory locations. Because memory addresses are sequential, it allows for O(1) time complexity when accessing elements via an index. Inserting or deleting elements in the middle of an array generally takes O(n) time because all subsequent elements must be shifted.",
                diagram: `\`\`\`mermaid
flowchart LR
    subgraph Memory
        direction LR
        A[0: 10] --> B[1: 20]
        B --> C[2: 30]
        C --> D[3: 40]
    end
\`\`\``,
                notes: "- Fixed size (in most languages)\n- O(1) access by index\n- O(n) insertion/deletion\n- Stored contiguously in memory",
                examTips: "🚨 Watch out for 'Index Out of Bounds' errors in array loops. Remember array indices generally start at 0!",
                questions: "1. What is the time complexity of finding a specific value in an unsorted array?\n2. Why is inserting at index 0 considered an expensive operation in arrays?"
            }
        };
    }

    if (msg.includes("study") || msg.includes("tips")) {
        return {
            content: "Here are some highly effective study tips.",
            structured: {
                simple: "Study smart, not just hard! Take breaks, test yourself, and sleep well.",
                detailed: "Cognitive science shows that active recall and spaced repetition are the most effective study techniques. Re-reading and highlighting are low-utility. Instead, simulate test conditions and space out your revision over increasing intervals.",
                diagram: null,
                notes: "- Pomodoro Technique: 25m work / 5m break\n- Active Recall: Self-testing\n- Spaced Repetition: Reviewing at increasing intervals\n- Feynman Technique: Teach it to someone else",
                examTips: "Do not cram the night before. Sleep is when memory consolidation happens.",
                questions: "1. How will you implement active recall for your next exam?\n2. What is the optimal pomodoro interval for your focus level?"
            }
        };
    }

    // Default structured response
    return {
        content: "I'm your **TasksPro Smart Learning Companion!** 🤖 I can help break down complex topics.",
        structured: {
            simple: "Just ask me to explain a concept, and I will break it down simply, provide details, diagrams, quick notes, and exam tips!",
            detailed: "Our new learning protocol ensures you understand from first principles. Try asking about 'Arrays', 'Binary Trees', or general 'Study Tips'.",
            diagram: null,
            notes: "Available features:\n- Simple explanations\n- In-depth details\n- Markdown diagrams\n- Quick revision notes\n- Curated Exam tips\n- Practice questions",
            examTips: "Always identify the core concept of a question before trying to answer it.",
            questions: "Are you ready to test your knowledge?"
        }
    };
}

export default function AIAssistantDrawer() {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, systemTheme } = useTheme();
    const pathname = usePathname();
    const { user } = useAuth();
    const { saveNote } = useNotes();

    // Chat State
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    // Active View inside Drawer // null = chat, else detailed/diagram/notes/exam
    const [activePanel, setActivePanel] = useState(null);
    const [panelContent, setPanelContent] = useState(null);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const currentTheme = theme === 'system' ? systemTheme : theme;
    const isDark = currentTheme === 'dark';

    // Global listener to open drawer via event (from Quick Actions)
    useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener('open-ai-drawer', handleOpen);
        return () => window.removeEventListener('open-ai-drawer', handleOpen);
    }, []);

    useEffect(() => {
        if (user) {
            const stored = localStorage.getItem(`taskspro_ai_chat_${user.uid}`);
            if (stored) {
                try { setMessages(JSON.parse(stored)); } catch (e) { /* ignore */ }
            }
        }
    }, [user]);

    useEffect(() => {
        if (messages.length > 0 && user) {
            localStorage.setItem(`taskspro_ai_chat_${user.uid}`, JSON.stringify(messages));
        }
    }, [messages, user]);

    useEffect(() => {
        if (isOpen && !activePanel) {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, isTyping, isOpen, activePanel]);

    const handlePanelOpen = (type, content) => {
        setActivePanel(type);
        setPanelContent(content);
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return;

        const userMsg = { role: "user", content: input, timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Simulate AI delay
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));

        const aiResponse = generateAIResponse(input, user?.role);
        const aiMsg = {
            role: "assistant",
            content: aiResponse.content,
            structured: aiResponse.structured,
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, aiMsg]);
        setIsTyping(false);
        inputRef.current?.focus();

        if (aiResponse.structured) {
            handlePanelOpen('detailed', aiResponse.structured);
        }
    };

    const clearChat = () => {
        setMessages([]);
        setActivePanel(null);
        setPanelContent(null);
        localStorage.removeItem(`taskspro_ai_chat_${user?.uid}`);
    };

    const quickPrompts = [
        "Explain array",
        "How to improve my grades?",
        "What is CSS Flexbox?",
    ];

    // Only show in dashboard context
    if (!pathname.startsWith('/dashboard')) return null;

    return (
        <>
            {/* The Floating Action Button (FAB) */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 lg:right-10 z-40 p-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 animate-float
                ${isDark ? 'bg-gradient-to-br from-primary-600 to-secondary-600 shadow-primary-900/50 text-white' : 'bg-gradient-to-br from-primary-500 to-secondary-500 shadow-primary-500/40 text-white'}
                `}
                title="Open Smart AI"
            >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </button>

            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 dark:bg-slate-900/60 backdrop-blur-sm z-50 transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sliding Drawer */}
            <div className={`fixed inset-y-0 right-0 z-50 w-full sm:w-[450px] md:w-[500px] lg:w-[600px] shadow-2xl transform transition-transform duration-500 ease-in-out flex flex-col
                ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                ${isDark ? 'bg-slate-900 border-l border-slate-800' : 'bg-slate-50 border-l border-slate-200'}
            `}>

                {/* Header */}
                <div className={`flex items-center justify-between p-4 px-6 border-b ${isDark ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-white/90'} backdrop-blur-xl shrink-0`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white shadow-lg">
                            <span className="text-lg">🤖</span>
                        </div>
                        <div>
                            <h2 className={`font-extrabold text-lg tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Smart Companion</h2>
                            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                AI Online
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2 items-center">
                        {messages.length > 0 && !activePanel && (
                            <button onClick={clearChat} className={`text-[10px] font-bold px-2 py-1.5 rounded-lg transition-colors ${isDark ? 'text-slate-400 hover:text-red-400 hover:bg-slate-800' : 'text-slate-500 hover:text-red-500 hover:bg-slate-100'}`}>
                                Clear
                            </button>
                        )}
                        <button onClick={() => setIsOpen(false)} className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`} title="Close panel">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                </div>

                {/* Main Content Area: Chat or Detail Panel */}
                <div className="flex-1 overflow-hidden relative">

                    {/* CHAT VIEW */}
                    <div className={`absolute inset-0 flex flex-col transition-transform duration-500 ${activePanel ? '-translate-x-full' : 'translate-x-0'}`}>
                        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
                            {messages.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                                    <div className="w-20 h-20 bg-gradient-to-br from-primary-50 to-secondary-500/10 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-3xl flex items-center justify-center mb-4">
                                        <span className="text-4xl">🧠</span>
                                    </div>
                                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">Hi {user?.name || user?.email?.split('@')[0]}! 👋</h2>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">Ask me anything. I break down complex topics using the Feynman technique and active recall.</p>
                                    <div className="flex flex-wrap gap-2 justify-center max-w-sm">
                                        {quickPrompts.map((prompt, i) => (
                                            <button key={i} onClick={() => { setInput(prompt); inputRef.current?.focus(); }}
                                                className="text-xs font-bold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-900/30 hover:bg-primary-100 dark:hover:bg-primary-900/50 px-3 py-2 rounded-xl transition-colors border border-primary-100 dark:border-primary-800/50">
                                                {prompt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {messages.map((msg, i) => (
                                        <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                            <div className={`max-w-[85%] sm:max-w-[90%] ${msg.role === 'user'
                                                ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-2xl rounded-br-md px-4 py-3 shadow-md'
                                                : isDark ? 'bg-slate-800 text-slate-200 rounded-2xl rounded-bl-md px-4 py-3 border border-slate-700 shadow-sm' : 'bg-white text-slate-800 rounded-2xl rounded-bl-md px-4 py-3 border border-slate-200 shadow-sm'
                                                }`}>

                                                {msg.role === 'assistant' && (
                                                    <div className="flex items-center gap-1.5 mb-2 border-b border-slate-100 dark:border-slate-700 pb-2">
                                                        <span className="text-xs">🤖</span>
                                                        <span className="text-[10px] font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider">Smart Companion</span>
                                                    </div>
                                                )}

                                                <div className={`text-sm leading-relaxed prose prose-sm dark:prose-invert max-w-none`}>
                                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                        {msg.role === 'assistant' ? msg.structured?.simple || msg.content : msg.content}
                                                    </ReactMarkdown>
                                                </div>

                                                <p className={`text-[9px] mt-2 font-medium text-right ${msg.role === 'user' ? 'text-white/70' : 'text-slate-400'}`}>
                                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>

                                            {/* Action Buttons for AI Responses */}
                                            {msg.role === 'assistant' && msg.structured && (
                                                <div className="flex flex-wrap gap-2 mt-2 ml-2">
                                                    <button onClick={() => handlePanelOpen('detailed', msg.structured)} className="text-xs px-2.5 py-1.5 rounded-lg font-bold border bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700 transition-colors shadow-sm">
                                                        📖 Details
                                                    </button>
                                                    {msg.structured.diagram && (
                                                        <button onClick={() => handlePanelOpen('diagram', msg.structured)} className="text-xs px-2.5 py-1.5 rounded-lg font-bold border bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700 transition-colors shadow-sm">
                                                            📊 Diagram
                                                        </button>
                                                    )}
                                                    <button onClick={() => handlePanelOpen('notes', msg.structured)} className="text-xs px-2.5 py-1.5 rounded-lg font-bold border bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700 transition-colors shadow-sm">
                                                        📝 Notes
                                                    </button>
                                                    <button onClick={() => handlePanelOpen('exam', msg.structured)} className="text-xs px-2.5 py-1.5 rounded-lg font-bold border bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700 transition-colors shadow-sm">
                                                        🎯 Exam
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    {isTyping && (
                                        <div className="flex justify-start">
                                            <div className={`${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-2xl rounded-bl-md px-4 py-3 border shadow-sm`}>
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-xs">🤖</span>
                                                    <div className="flex gap-1">
                                                        {[0, 1, 2].map(i => (
                                                            <div key={i} className="w-2 h-2 rounded-full bg-primary-400" style={{ animation: 'pulse-soft 1.4s infinite', animationDelay: `${i * 0.2}s` }}></div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className={`p-4 border-t ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
                            <form onSubmit={sendMessage} className={`flex gap-3 p-2 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} shadow-sm focus-within:ring-2 focus-within:ring-primary-500/50 transition-all`}>
                                <button type="button" className={`p-3 rounded-xl transition-colors ${isDark ? 'text-slate-400 hover:text-primary-400 hover:bg-slate-700' : 'text-slate-400 hover:text-primary-600 hover:bg-slate-100'}`} title="Attach">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                                </button>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    placeholder="Message Smart AI..."
                                    className="bg-transparent border-0 flex-1 focus:ring-0 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 px-2 text-sm"
                                    disabled={isTyping}
                                />
                                <button type="submit" disabled={!input.trim() || isTyping}
                                    className="btn-primary w-11 h-11 p-0 flex items-center justify-center rounded-xl shadow-none disabled:opacity-50 shrink-0">
                                    <svg className="w-5 h-5 -rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                                </button>
                            </form>
                            <p className="text-center text-[10px] font-medium text-slate-400 mt-2">AI can make mistakes. Verify important information.</p>
                        </div>
                    </div>

                    {/* DETAIL PANEL VIEW (Slides in from right over chat) */}
                    <div className={`absolute inset-0 flex flex-col bg-slate-50 dark:bg-slate-900 transition-transform duration-500 ${activePanel ? 'translate-x-0' : 'translate-x-full'}`}>
                        {panelContent && (
                            <>
                                {/* Panel Header */}
                                <div className={`flex items-center gap-3 px-6 py-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                                    <button onClick={() => setActivePanel(null)} className={`p-2 -ml-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-200 text-slate-600'}`}>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                                    </button>
                                    <div className="flex items-center gap-2">
                                        {activePanel === 'detailed' && <span className="text-xl">📖</span>}
                                        {activePanel === 'diagram' && <span className="text-xl">📊</span>}
                                        {activePanel === 'notes' && <span className="text-xl">📝</span>}
                                        {activePanel === 'exam' && <span className="text-xl">🎯</span>}
                                        <h2 className={`font-bold capitalize ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                            {activePanel === 'detailed' ? 'Detailed Explanation' :
                                                activePanel === 'diagram' ? 'Visual Flowchart' :
                                                    activePanel === 'notes' ? 'Quick Notes' : 'Exam & Practice'}
                                        </h2>
                                    </div>
                                </div>

                                {/* Panel Content Area */}
                                <div className="flex-1 overflow-y-auto p-6 sm:p-8 prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary-600 prose-pre:bg-slate-900 prose-pre:text-slate-50 text-sm">
                                    {activePanel === 'detailed' && (
                                        <div className="animate-fade-in-up space-y-4">
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{panelContent.detailed}</ReactMarkdown>
                                        </div>
                                    )}

                                    {activePanel === 'diagram' && panelContent.diagram && (
                                        <div className="animate-fade-in-up font-mono overflow-x-auto bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    code({ node, inline, className, children, ...props }) {
                                                        const match = /language-(\w+)/.exec(className || '')
                                                        if (!inline && match && match[1] === 'mermaid') {
                                                            return <Mermaid chart={String(children).replace(/\n$/, '')} />
                                                        }
                                                        return <code className={className} {...props}>{children}</code>
                                                    }
                                                }}
                                            >
                                                {panelContent.diagram}
                                            </ReactMarkdown>
                                        </div>
                                    )}

                                    {activePanel === 'notes' && (
                                        <div className="animate-fade-in-up space-y-6">
                                            <div className="bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-400 p-6 rounded-r-xl outline outline-1 outline-amber-200 dark:outline-amber-800">
                                                <ReactMarkdown remarkPlugins={[remarkGfm]}>{panelContent.notes}</ReactMarkdown>
                                            </div>
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => {
                                                        const element = document.createElement("a");
                                                        const file = new Blob([panelContent.notes], { type: 'text/plain' });
                                                        element.href = URL.createObjectURL(file);
                                                        element.download = `smart_notes_${Date.now()}.txt`;
                                                        document.body.appendChild(element);
                                                        element.click();
                                                    }}
                                                    className="btn-secondary w-full py-2.5 justify-center flex items-center gap-2"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                                    Export .txt
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        if (saveNote(panelContent.notes, 'AI Study Assistant', ['flashcard'])) {
                                                            setSaveSuccess(true);
                                                            setTimeout(() => setSaveSuccess(false), 2000);
                                                        }
                                                    }}
                                                    className={`w-full py-2.5 flex justify-center items-center gap-2 transition-colors duration-300 font-bold text-sm ${saveSuccess ? 'bg-emerald-500 text-white rounded-xl' : 'btn-primary shadow-none'}`}
                                                    disabled={saveSuccess}
                                                >
                                                    {saveSuccess ? (
                                                        <> <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Saved! </>
                                                    ) : (
                                                        <> <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg> Save to Notebook </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {activePanel === 'exam' && (
                                        <div className="animate-fade-in-up space-y-6">
                                            <div className="bg-rose-50 dark:bg-rose-900/10 p-5 rounded-2xl border border-rose-200 dark:border-rose-800 outline outline-2 outline-rose-100 dark:outline-rose-900/50 outline-offset-2">
                                                <h3 className="text-rose-800 dark:text-rose-400 mt-0 mb-2 flex items-center gap-2 text-base">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                                    Exam Tips
                                                </h3>
                                                <p className="text-rose-700 dark:text-rose-300 m-0">{panelContent.examTips}</p>
                                            </div>

                                            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm">
                                                <h3 className="text-slate-800 dark:text-slate-200 mt-0 mb-4 border-b border-slate-100 dark:border-slate-700 pb-2 flex items-center gap-2 text-base">
                                                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                                    Practice Questions
                                                </h3>
                                                <ReactMarkdown remarkPlugins={[remarkGfm]}>{panelContent.questions}</ReactMarkdown>
                                                <button
                                                    onClick={() => {
                                                        const content = `# Exam Tips\n${panelContent.examTips}\n\n# Practice Questions\n${panelContent.questions}`;
                                                        if (saveNote(content, 'AI Study Assistant', ['exam_prep', 'practice'])) {
                                                            setSaveSuccess(true);
                                                            setTimeout(() => setSaveSuccess(false), 2000);
                                                        }
                                                    }}
                                                    className={`mt-4 w-full py-2.5 flex justify-center items-center gap-2 transition-colors duration-300 font-bold text-sm ${saveSuccess ? 'bg-emerald-500 text-white rounded-xl' : 'btn-primary shadow-none'}`}
                                                    disabled={saveSuccess}
                                                >
                                                    {saveSuccess ? "Saved to Notebook!" : "Save Exam Prep"}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
