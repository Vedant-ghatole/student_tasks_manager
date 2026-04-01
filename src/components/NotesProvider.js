"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';

const NotesContext = createContext(null);

export function NotesProvider({ children }) {
    const { user } = useAuth();
    const [notes, setNotes] = useState([]);

    // Load notes when user changes
    useEffect(() => {
        if (user) {
            const storedNotes = localStorage.getItem(`taskspro_notes_${user.uid}`);
            if (storedNotes) {
                try {
                    setNotes(JSON.parse(storedNotes));
                } catch (e) {
                    console.error("Failed to parse notes", e);
                }
            }
        } else {
            setNotes([]); // Clear notes on logout
        }
    }, [user]);

    // Save note function
    const saveNote = (noteContent, source = 'AI Assistant', tags = []) => {
        if (!user) return false;

        const newNote = {
            id: Date.now().toString(),
            content: noteContent,
            source: source,
            tags: tags,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        const updatedNotes = [newNote, ...notes];
        setNotes(updatedNotes);
        localStorage.setItem(`taskspro_notes_${user.uid}`, JSON.stringify(updatedNotes));
        return true;
    };

    const deleteNote = (id) => {
        if (!user) return;
        const updatedNotes = notes.filter(n => n.id !== id);
        setNotes(updatedNotes);
        localStorage.setItem(`taskspro_notes_${user.uid}`, JSON.stringify(updatedNotes));
    };

    const updateNote = (id, newContent) => {
        if (!user) return;
        const updatedNotes = notes.map(n =>
            n.id === id ? { ...n, content: newContent, updatedAt: new Date().toISOString() } : n
        );
        setNotes(updatedNotes);
        localStorage.setItem(`taskspro_notes_${user.uid}`, JSON.stringify(updatedNotes));
    }

    return (
        <NotesContext.Provider value={{ notes, saveNote, deleteNote, updateNote }}>
            {children}
        </NotesContext.Provider>
    );
}

export const useNotes = () => useContext(NotesContext);
