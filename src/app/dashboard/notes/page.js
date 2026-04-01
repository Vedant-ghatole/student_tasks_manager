"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { useNotes } from "@/components/NotesProvider";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function NotesPage() {
    const { user } = useAuth();
    const { notes, deleteNote, updateNote } = useNotes();
    const [searchQuery, setSearchQuery] = useState("");
    const [activeNote, setActiveNote] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState("");

    const filteredNotes = notes.filter(note =>
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleEditSave = () => {
        if (activeNote) {
            updateNote(activeNote.id, editContent);
            setActiveNote({ ...activeNote, content: editContent });
            setIsEditing(false);
        }
    };

    const handleExportText = () => {
        if (!activeNote) return;
        const element = document.createElement("a");
        const file = new Blob([activeNote.content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `note_${activeNote.id}.txt`;
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
    }

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <span className="text-4xl mb-4">📝</span>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Please log in to view your notes</h2>
            </div>
        );
    }

    return (
        <div className="animate-fade-in-up flex flex-col h-[calc(100vh-120px)] lg:flex-row gap-6">
            {/* Sidebar List */}
            <div className="w-full lg:w-1/3 flex flex-col h-full bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                        <span className="p-1.5 bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 rounded-lg">📚</span>
                        Smart Notebook
                    </h2>
                    <div className="relative">
                        <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        <input
                            type="text"
                            placeholder="Search notes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-800 dark:text-slate-200"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                    {filteredNotes.length === 0 ? (
                        <div className="text-center py-10 px-4">
                            <p className="text-slate-500 dark:text-slate-400 text-sm">No notes found. Create notes from the AI Assistant.</p>
                        </div>
                    ) : (
                        filteredNotes.map(note => (
                            <button
                                key={note.id}
                                onClick={() => { setActiveNote(note); setIsEditing(false); }}
                                className={`w-full text-left p-4 rounded-xl transition-all border ${activeNote?.id === note.id
                                    ? 'bg-primary-50 border-primary-200 dark:bg-primary-900/20 dark:border-primary-800/50 shadow-sm'
                                    : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/50 dark:hover:border-slate-700'}`}
                            >
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium flex items-center justify-between">
                                    <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                                    <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full text-[10px]">{note.source}</span>
                                </p>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 line-clamp-2 leading-relaxed">
                                    {note.content.substring(0, 100).replace(/[#*_~`]/g, '')}...
                                </p>
                            </button>
                        ))
                    )}
                </div>
            </div>

            {/* Main Editor/Viewer Area */}
            <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                {activeNote ? (
                    <>
                        <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                            <div className="flex items-center gap-3">
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
                                    Saved from {activeNote.source}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                {isEditing ? (
                                    <>
                                        <button onClick={() => setIsEditing(false)} className="text-xs px-3 py-1.5 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                                            Cancel
                                        </button>
                                        <button onClick={handleEditSave} className="text-xs px-3 py-1.5 font-medium bg-primary-600 text-white hover:bg-primary-700 rounded-lg transition-colors flex items-center gap-1.5">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                            Save
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={handleExportText} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors" title="Export as Text">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                        </button>
                                        <button onClick={() => { setEditContent(activeNote.content); setIsEditing(true); }} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Edit Note">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                        </button>
                                        <button onClick={() => { deleteNote(activeNote.id); setActiveNote(null); }} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors" title="Delete Note">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
                            {isEditing ? (
                                <textarea
                                    value={editContent}
                                    onChange={(e) => setEditContent(e.target.value)}
                                    className="w-full h-full min-h-[400px] p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none font-mono text-sm leading-relaxed text-slate-800 dark:text-slate-200"
                                    placeholder="Write your notes here in markdown..."
                                />
                            ) : (
                                <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary-600 prose-pre:bg-slate-900 prose-pre:text-slate-50">
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{activeNote.content}</ReactMarkdown>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8">
                        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                            <span className="text-4xl text-slate-300 dark:text-slate-600">📝</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">Select a Note</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                            Choose a note from the sidebar to view or edit its contents. You can save explanations directly from the AI Assistant.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
