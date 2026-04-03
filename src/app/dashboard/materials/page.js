"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";

export default function MaterialsPage() {
    const { user } = useAuth();
    const [materials, setMaterials] = useState([]);
    const [showUploadForm, setShowUploadForm] = useState(false);
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [file, setFile] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchMaterials();
    }, []);

    const fetchMaterials = async () => {
        const { data, error } = await supabase
            .from('materials')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Error fetching materials:", error);
        } else {
            setMaterials(data || []);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!title || !subject || !file) return;

        setUploading(true);
        try {
            const fileName = `${Date.now()}-${file.name}`;

            // Upload to storage
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('study-materials')
                .upload(fileName, file);

            if (uploadError) {
                console.error("Storage upload error:", uploadError);
                alert("Failed to upload file. Ensure the 'study-materials' bucket exists and is public.");
                setUploading(false);
                return;
            }

            // Get public URL
            const { data: urlData } = supabase.storage
                .from('study-materials')
                .getPublicUrl(fileName);

            const fileUrl = urlData.publicUrl;

            // Save to database
            const { error: dbError } = await supabase.from('materials').insert([
                {
                    title,
                    subject,
                    file_url: fileUrl
                },
            ]);

            if (dbError) {
                console.error("Database insert error:", dbError);
                alert("Failed to save material to database. Ensure 'materials' table exists.");
            } else {
                fetchMaterials();
                setTitle(""); setSubject(""); setFile(null);
                setShowUploadForm(false);
            }
        } catch (error) {
            console.error("Unexpected error:", error);
        } finally {
            setUploading(false);
        }
    };

    const filtered = materials.filter(m =>
        m.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.subject?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const subjects = [...new Set(materials.map(m => m.subject).filter(Boolean))];

    return (
        <div className="animate-fade-in-up space-y-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Study Materials</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{materials.length} resource{materials.length !== 1 ? 's' : ''} available</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative flex-1 sm:flex-none">
                        <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        <input type="text" placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-9 pr-4 py-2.5 w-full sm:w-56 rounded-xl border border-slate-200 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                    </div>
                    {(user?.role === "teacher" || user?.role === "cr") && (
                        <button onClick={() => setShowUploadForm(!showUploadForm)} className="btn-primary flex items-center gap-2 whitespace-nowrap">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                            {showUploadForm ? "Cancel" : "Upload"}
                        </button>
                    )}
                </div>
            </div>

            {showUploadForm && (
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm animate-fade-in-up" style={{ animationDuration: '0.3s' }}>
                    <h2 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Upload Material</h2>
                    <form onSubmit={handleUpload} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Title</label>
                                <input type="text" required value={title} onChange={e => setTitle(e.target.value)} className="input-field dark:bg-slate-900 dark:text-white dark:border-slate-700" placeholder="e.g., Chapter 5 Notes" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Subject</label>
                                <input type="text" required value={subject} onChange={e => setSubject(e.target.value)} className="input-field dark:bg-slate-900 dark:text-white dark:border-slate-700" placeholder="e.g., Data Structures" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">File</label>
                            <input type="file" required onChange={e => setFile(e.target.files[0])} className="block w-full text-sm text-slate-500 dark:text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary-50 dark:file:bg-primary-500/10 file:text-primary-700 dark:file:text-primary-400 hover:file:bg-primary-100 dark:hover:file:bg-primary-500/20 transition-all" />
                        </div>
                        <button type="submit" disabled={uploading} className="btn-primary">
                            {uploading ? "Uploading..." : "Upload File"}
                        </button>
                    </form>
                </div>
            )}

            {/* Subject filters */}
            {subjects.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                    <button onClick={() => setSearchQuery("")} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${!searchQuery ? 'bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}`}>All</button>
                    {subjects.map(s => (
                        <button key={s} onClick={() => setSearchQuery(s)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${searchQuery === s ? 'bg-primary-100 text-primary-700 dark:bg-primary-500/20 dark:text-primary-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}`}>{s}</button>
                    ))}
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.length === 0 ? (
                    <div className="col-span-full text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                        <div className="mx-auto w-14 h-14 bg-teal-50 dark:bg-teal-500/10 rounded-2xl flex items-center justify-center mb-3">
                            <svg className="w-7 h-7 text-teal-400 dark:text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                        </div>
                        <p className="font-bold text-slate-800 dark:text-white">No materials yet</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Upload study resources to share with your class.</p>
                    </div>
                ) : (
                    filtered.map(m => (
                        <div key={m.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 flex flex-col h-full card-hover">
                            <span className="inline-flex items-center rounded-lg bg-primary-50 dark:bg-primary-500/10 px-2.5 py-1 text-[10px] font-bold text-primary-700 dark:text-primary-400 uppercase tracking-wider w-fit mb-3">{m.subject}</span>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 line-clamp-2">{m.title}</h3>
                            <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                                <a href={m.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:text-primary-800 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                    Download / View PDF
                                </a>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
