"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/components/AuthProvider";
import { 
    GraduationCap, User, Plus, Calendar, Flag, CheckCircle2, Circle, 
    Trash2, Edit2, GripVertical, Check, Search, Inbox, ChevronDown, ChevronRight
} from "lucide-react";

export default function TodoPage() {
    const { user } = useAuth();
    const [todos, setTodos] = useState([]);
    const [activeTab, setActiveTab] = useState("academic");
    const [searchQuery, setSearchQuery] = useState("");

    // Form state
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("medium");
    const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);

    // Editing state
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

    // UI state
    const [showCompleted, setShowCompleted] = useState(true);
    const [draggedItem, setDraggedItem] = useState(null);

    // Load from localStorage
    useEffect(() => {
        if (!user) return;
        const stored = localStorage.getItem(`todos_${user.uid}`);
        if (stored) {
            try { setTodos(JSON.parse(stored)); } catch (e) { /* ignore */ }
        }
    }, [user]);

    // Save to localStorage
    useEffect(() => {
        if (user) {
            localStorage.setItem(`todos_${user.uid}`, JSON.stringify(todos));
        }
    }, [todos, user]);

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newTodo = {
            id: Date.now().toString(),
            title: title.trim(),
            type: activeTab,
            priority,
            dueDate: dueDate || null,
            completed: false,
            createdAt: new Date().toISOString()
        };
        setTodos(prev => [newTodo, ...prev]);
        setTitle("");
        // Keep the due date and priority as previously selected for fast entry
    };

    const toggleTodo = (id) => {
        setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTodo = (id) => {
        setTodos(prev => prev.filter(t => t.id !== id));
    };

    const startEditing = (todo) => {
        setEditingId(todo.id);
        setEditTitle(todo.title);
    };

    const saveEdit = () => {
        if (!editTitle.trim()) {
            setEditingId(null);
            return;
        }
        setTodos(prev => prev.map(t => t.id === editingId ? { ...t, title: editTitle.trim() } : t));
        setEditingId(null);
    };

    // Drag and Drop handlers
    const handleDragStart = (e, todo) => {
        setDraggedItem(todo);
        e.dataTransfer.effectAllowed = "move";
        // Make it slightly transparent while dragging
        setTimeout(() => e.target.classList.add("opacity-50"), 0);
    };

    const handleDragEnd = (e) => {
        e.target.classList.remove("opacity-50");
        setDraggedItem(null);
    };

    const handleDragOver = (e) => {
        e.preventDefault(); // Necessary to allow dropping
        e.dataTransfer.dropEffect = "move";
    };

    const handleDrop = (e, targetTodo) => {
        e.preventDefault();
        if (!draggedItem || draggedItem.id === targetTodo.id) return;

        setTodos(prev => {
            const newTodos = [...prev];
            const draggedIdx = newTodos.findIndex(t => t.id === draggedItem.id);
            const targetIdx = newTodos.findIndex(t => t.id === targetTodo.id);
            
            newTodos.splice(draggedIdx, 1);
            newTodos.splice(targetIdx, 0, draggedItem);
            return newTodos;
        });
    };

    // Derived state
    const filteredTodos = todos
        .filter(t => t.type === activeTab)
        .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));

    const completedTodos = filteredTodos.filter(t => t.completed);
    
    // Grouping logic
    const todayStr = new Date().toISOString().split('T')[0];
    
    // In Today, we also put tasks with due dates in the past (overdue)
    const todayTodos = filteredTodos.filter(t => !t.completed && (!t.dueDate || t.dueDate <= todayStr));
    const upcomingTodos = filteredTodos.filter(t => !t.completed && t.dueDate && t.dueDate > todayStr);

    const tabs = [
        { id: "academic", label: "Academic", icon: <GraduationCap size={18} /> },
        { id: "personal", label: "Personal", icon: <User size={18} /> },
    ];

    const getPriorityColor = (level) => {
        switch(level) {
            case 'high': return 'text-red-600 bg-red-50 border border-red-200 dark:bg-red-500/10 dark:border-red-500/20';
            case 'medium': return 'text-amber-600 bg-amber-50 border border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/20';
            case 'low': return 'text-emerald-600 bg-emerald-50 border border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20';
            default: return 'text-slate-600 bg-slate-50 border border-slate-200 dark:bg-slate-500/10 dark:border-slate-800';
        }
    };

    const getPriorityIconColor = (level) => {
        switch(level) {
            case 'high': return 'text-red-500';
            case 'medium': return 'text-amber-500';
            case 'low': return 'text-emerald-500';
            default: return 'text-slate-500';
        }
    };


    const TaskCard = ({ todo }) => (
        <li 
            draggable={!todo.completed && !searchQuery}
            onDragStart={(e) => handleDragStart(e, todo)}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, todo)}
            className={`group flex items-start gap-3 sm:gap-4 p-3.5 sm:p-4 mb-3 sm:mb-2 -mx-2 sm:mx-0 rounded-2xl border transition-all duration-300 relative bg-white dark:bg-slate-900
                ${todo.completed 
                    ? 'border-transparent opacity-60 bg-slate-50 dark:bg-slate-800/30' 
                    : 'border-slate-200 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_16px_-6px_rgba(0,0,0,0.1)] hover:border-primary-300 dark:border-slate-800 dark:hover:border-primary-500/50 hover:-translate-y-[1px]'
                }
            `}
        >
            <div className={`mt-0.5 cursor-grab active:cursor-grabbing text-slate-400 opacity-30 sm:group-hover:opacity-100 transition-opacity ${todo.completed ? 'hidden' : 'block hidden sm:block'}`}>
                <GripVertical size={18} />
            </div>

            <button
                onClick={() => toggleTodo(todo.id)}
                className="flex-shrink-0 relative transition-transform hover:scale-110 active:scale-90"
            >
                {todo.completed ? (
                    <CheckCircle2 size={24} className="text-primary-500 dark:text-primary-400" fill="currentColor" opacity="0.2" />
                ) : (
                    <Circle size={24} className="text-slate-300 dark:text-slate-600 hover:text-primary-400 transition-colors" />
                )}
                {todo.completed && (
                    <CheckCircle2 size={24} className="text-primary-600 dark:text-primary-400 absolute inset-0" />
                )}
            </button>
            
            <div className="flex-1 min-w-0">
                {editingId === todo.id ? (
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') setEditingId(null); }}
                            autoFocus
                            className="flex-1 px-3 py-1.5 text-sm md:text-[15px] font-semibold bg-slate-100 dark:bg-slate-800 border focus:border-primary-500 rounded-xl outline-none"
                        />
                        <button onClick={saveEdit} className="p-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-500/10 rounded-xl transition-colors">
                            <Check size={16} />
                        </button>
                    </div>
                ) : (
                    <>
                        <p className={`font-semibold text-[15px] leading-snug break-words transition-colors ${todo.completed ? 'line-through text-slate-500 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'}`}>
                            {todo.title}
                        </p>
                        
                        {!todo.completed && (
                            <div className="flex items-center gap-3 mt-2 text-[11px] font-bold tracking-wide uppercase">
                                <span className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${getPriorityColor(todo.priority)}`}>
                                    <Flag size={12} className={getPriorityIconColor(todo.priority)} />
                                    <span>{todo.priority}</span>
                                </span>
                                
                                {todo.dueDate && (
                                    <span className={`flex items-center gap-1.5 ${todo.dueDate < todayStr ? 'text-red-500' : 'text-slate-400 dark:text-slate-500'}`}>
                                        <Calendar size={12} />
                                        {todo.dueDate === todayStr ? 'Today' : new Date(todo.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        {todo.dueDate < todayStr && ' (Overdue)'}
                                    </span>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>

            <div className={`items-center gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity ${editingId === todo.id ? 'hidden' : 'flex'}`}>
                {!todo.completed && (
                    <button
                        onClick={() => startEditing(todo)}
                        className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-xl transition-colors"
                        title="Edit task"
                    >
                        <Edit2 size={16} />
                    </button>
                )}
                <button
                    onClick={() => deleteTodo(todo.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
                    title="Delete task"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </li>
    );

    return (
        <div className="max-w-4xl mx-auto animate-fade-in-up pb-32">
            
            {/* Header & Tabs */}
            <div className="sticky top-0 z-30 bg-slate-50/80 dark:bg-[#0f172a]/80 backdrop-blur-2xl pt-6 pb-5 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Tasks</h1>
                        <p className="text-[13px] font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                            {todayTodos.length} items due today
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        {/* Search Bar */}
                        <div className="relative group w-full sm:w-64">
                            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search tasks..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2.5 w-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl text-[13px] font-semibold focus:border-primary-500 transition-all dark:text-white outline-none placeholder:text-slate-400"
                            />
                        </div>

                        {/* Segmented Control / Tabs */}
                        <div className="flex p-1 bg-slate-200/50 dark:bg-slate-800 rounded-2xl w-full sm:w-auto overflow-hidden">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex-1 sm:flex-none relative flex items-center justify-center gap-2 px-5 py-2 rounded-xl text-[13px] font-extrabold transition-all duration-300 z-10 ${activeTab === tab.id
                                            ? 'text-primary-700 dark:text-white'
                                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                                        }`}
                                >
                                    {activeTab === tab.id && (
                                        <span className="absolute inset-0 bg-white dark:bg-slate-700 rounded-xl shadow-sm -z-10 animate-fade-in"></span>
                                    )}
                                    {tab.icon}
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Input Form Bar */}
            <form onSubmit={handleAddTodo} className="relative z-20 mb-10">
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded-[24px] border border-slate-200 dark:border-slate-800 shadow-sm focus-within:shadow-md focus-within:border-primary-400 transition-all">
                    
                    <div className="flex-1 flex items-center w-full px-4 py-3 md:py-2">
                        <Plus size={20} className="text-primary-500 mr-3 hidden md:block" />
                        <input
                            type="text"
                            placeholder="Add a new task... (press Enter)"
                            className="w-full bg-transparent border-0 p-0 text-[15px] font-semibold placeholder:text-slate-400 focus:ring-0 dark:text-white outline-none"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            autoFocus
                        />
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap items-center w-full md:w-auto gap-2 px-2 pb-2 md:px-0 md:pb-0">
                        <div className="flex-1 sm:flex-none flex items-center bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-700 hover:border-slate-300 transition-colors cursor-pointer min-w-0">
                            <Calendar size={16} className="text-slate-400 mr-2 flex-shrink-0" />
                            <input
                                type="date"
                                className="w-full bg-transparent border-0 p-0 text-[13px] font-bold text-slate-600 dark:text-slate-300 focus:ring-0 cursor-pointer outline-none min-w-0"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                            />
                        </div>

                        <div className="flex-1 sm:flex-none flex items-center bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5 border border-slate-200 dark:border-slate-700 hover:border-slate-300 transition-colors cursor-pointer min-w-0">
                            <Flag size={16} className={`${getPriorityIconColor(priority)} mr-2 flex-shrink-0`} />
                            <select
                                className="w-full bg-transparent border-0 p-0 text-[13px] font-bold focus:ring-0 cursor-pointer text-slate-600 dark:text-slate-300 outline-none appearance-none pr-4 min-w-0"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                            >
                                <option value="low">Low Priority</option>
                                <option value="medium">Medium Priority</option>
                                <option value="high">High Priority</option>
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            disabled={!title.trim()}
                            className="w-full sm:w-auto ml-0 md:ml-1 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
                        >
                            <span className="md:hidden">Add Task</span>
                            <Plus size={18} className="hidden md:block" />
                        </button>
                    </div>
                </div>
            </form>

            {/* Task Lists */}
            <div className="space-y-10">
                {/* Empty State */}
                {filteredTodos.length === 0 && !searchQuery ? (
                    <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 border-dashed">
                        <div className="mx-auto w-20 h-20 mb-6 relative">
                            <div className="absolute inset-0 bg-primary-100 dark:bg-primary-500/10 rounded-2xl rotate-6"></div>
                            <div className="absolute inset-0 bg-primary-50 dark:bg-primary-500/5 rounded-2xl -rotate-6"></div>
                            <div className="relative w-full h-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl flex items-center justify-center shadow-sm">
                                <CheckCircle2 size={36} className="text-primary-400" />
                            </div>
                        </div>
                        <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">All clear!</h3>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium max-w-sm mx-auto text-sm">
                            No {activeTab} tasks yet. Sit back and relax, or add a task above to get started.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* No Search Results */}
                        {searchQuery && filteredTodos.length === 0 && (
                            <div className="text-center py-16 text-slate-500 dark:text-slate-400">
                                <Search size={40} className="mx-auto mb-4 opacity-20" />
                                <p className="font-bold text-lg">No tasks found for "{searchQuery}"</p>
                            </div>
                        )}

                        {/* Today Section */}
                        {todayTodos.length > 0 && (
                            <div className="animate-fade-in-up">
                                <h2 className="text-[12px] font-extrabold text-slate-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block shadow-sm shadow-red-500/40"></span>
                                    Today & Overdue
                                    <span className="ml-2 text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full text-[10px]">{todayTodos.length}</span>
                                </h2>
                                <ul>
                                    {todayTodos.map(todo => <TaskCard key={todo.id} todo={todo} />)}
                                </ul>
                            </div>
                        )}

                        {/* Upcoming Section */}
                        {upcomingTodos.length > 0 && (
                            <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                                <h2 className="text-[12px] font-extrabold text-slate-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block shadow-sm shadow-blue-500/40"></span>
                                    Upcoming
                                    <span className="ml-2 text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full text-[10px]">{upcomingTodos.length}</span>
                                </h2>
                                <ul>
                                    {upcomingTodos.map(todo => <TaskCard key={todo.id} todo={todo} />)}
                                </ul>
                            </div>
                        )}

                        {/* Completed Section */}
                        {completedTodos.length > 0 && (
                            <div className="pt-6 animate-fade-in-up border-t border-slate-200 dark:border-slate-800 border-dashed" style={{ animationDelay: '200ms' }}>
                                <button 
                                    onClick={() => setShowCompleted(!showCompleted)} 
                                    className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-widest text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-white transition-colors mb-4 group"
                                >
                                    <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
                                        {showCompleted ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                    </span>
                                    Completed
                                    <span className="ml-2 text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full text-[10px]">{completedTodos.length}</span>
                                </button>
                                
                                {showCompleted && (
                                    <ul className="opacity-80">
                                        {completedTodos.map(todo => <TaskCard key={todo.id} todo={todo} />)}
                                    </ul>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
