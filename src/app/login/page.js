"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { 
    Mail, Lock, User as UserIcon, Eye, EyeOff, BookOpen, Presentation, Users, 
    LockKeyhole, ShieldCheck, CheckCircle2, ChevronRight 
} from "lucide-react";

// ─── CONSTANTS ───
const ROLES = [
    { id: "student", label: "Student", icon: <BookOpen size={20} />, desc: "Manage assignments and track progress" },
    { id: "teacher", label: "Teacher", icon: <Presentation size={20} />, desc: "Create and manage tasks" },
    { id: "cr", label: "CR / SRC", icon: <Users size={20} />, desc: "Coordinate class activities" },
];

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [role, setRole] = useState("student");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const [touched, setTouched] = useState({});
    const [success, setSuccess] = useState(false);
    const [savedEmail, setSavedEmail] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    
    // Autofocus refs
    const emailRef = useRef(null);
    const nameRef = useRef(null);

    const { user, loading: authLoading, loginWithEmail, registerWithEmail, loginWithGoogle } = useAuth();
    const router = useRouter();

    // Auto redirect if logged in
    useEffect(() => {
        if (!authLoading && user) {
            router.push("/dashboard");
        }
    }, [user, authLoading, router]);

    // Mount & Remembered Email
    useEffect(() => {
        const saved = localStorage.getItem("taskspro_remembered_email");
        if (saved) {
            setSavedEmail(saved);
            setEmail(saved);
            setRememberMe(true);
        }
    }, []);

    // Autofocus when switching tabs
    useEffect(() => {
        if (!isLogin && nameRef.current) {
            nameRef.current.focus();
        } else if (isLogin && emailRef.current) {
            emailRef.current.focus();
        }
    }, [isLogin]);

    // Validation helpers
    const getFieldError = (field) => {
        if (!touched[field]) return null;
        if (field === "name" && !isLogin && !name) return "Full Name is required";
        if (field === "email") {
            if (!email) return "Email is required";
            if (!email.includes("@") || !email.includes(".")) return "Enter a valid email address";
        }
        if (field === "password") {
            if (!password) return "Password is required";
            if (password.length < 6) return "Password must be at least 6 characters";
        }
        return null;
    };

    const getFieldStatus = (field) => {
        if (!touched[field]) return "idle";
        if (getFieldError(field)) return "error";
        return "valid";
    };

    const handleBlur = (field) => {
        setFocusedField(null);
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    const isFormValid = () => {
        if (isLogin) {
            return email.includes("@") && password.length >= 6;
        } else {
            return name.trim().length > 0 && email.includes("@") && password.length >= 6;
        }
    };

    // Auth handler
    const handleAuth = useCallback(async (e) => {
        if (e) e.preventDefault();
        setTouched({ email: true, password: true, name: !isLogin });
        const errors = [getFieldError("email"), getFieldError("password")];
        if (!isLogin) errors.push(getFieldError("name"));
        const firstError = errors.find(Boolean);
        if (firstError) { setError(firstError); return; }

        setLoading(true);
        setError("");
        
        try {
            if (rememberMe) localStorage.setItem("taskspro_remembered_email", email);
            else localStorage.removeItem("taskspro_remembered_email");

            if (isLogin) {
                await loginWithEmail(email, password);
            } else {
                await registerWithEmail(email, password, name || email.split('@')[0], role);
            }

            setSuccess(true);
            router.push("/dashboard");
        } catch (err) {
            setSuccess(false);
            if (err.code === 'auth/email-already-in-use') setError("This email is already registered. Try signing in.");
            else if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') setError("Invalid email or password.");
            else setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [email, password, name, role, isLogin, rememberMe, loginWithEmail, registerWithEmail, router]);

    const handleGoogleSignIn = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            await loginWithGoogle(role);
            setSuccess(true);
            router.push("/dashboard");
        } catch (err) {
            setSuccess(false);
            if (err.code !== 'auth/popup-closed-by-user') {
                setError(err.message || "Google sign in failed. Please try again.");
            }
        } finally { setLoading(false); }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [role, loginWithGoogle, router]);

    // Input classes
    const ringClass = (field) => {
        const s = getFieldStatus(field);
        if (focusedField === field) return "border-primary-500 ring-4 ring-primary-500/10";
        if (s === "error") return "border-red-300 ring-4 ring-red-500/10";
        return "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700";
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#020617] flex flex-col items-center justify-center p-4 sm:p-6 lg:p-12 transition-colors duration-300 relative overflow-hidden z-0">
            {/* Ambient Lighting Background */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary-500/10 dark:bg-primary-500/15 blur-[120px] rounded-[100%] pointer-events-none -z-10 animate-pulse-soft"></div>
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-secondary-500/5 dark:bg-secondary-500/10 blur-[100px] rounded-full pointer-events-none -z-10"></div>

            {/* Logo Header */}
            <div className="mb-8 flex flex-col items-center animate-fade-in-up z-10">
                <div className="h-12 w-12 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 mb-5 relative group cursor-default">
                    <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Join TasksPro</h1>
                <p className="text-[15px] font-medium text-slate-500 dark:text-slate-400">Create your account to get started</p>
            </div>

            {/* Main Card */}
            <div className={`w-full max-w-[440px] ${!isLogin ? 'md:max-w-[540px]' : ''} bg-white dark:bg-[#0f172a]/60 dark:backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-slate-200/60 dark:border-slate-700/50 p-6 sm:p-10 relative z-10 transition-all duration-300`}>
                
                {/* Success overlay */}
                {success && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm animate-fade-in text-center rounded-3xl">
                        <div>
                            <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mx-auto mb-5 animate-count-up relative">
                                <div className="absolute inset-0 border-2 border-emerald-500 rounded-full animate-ping opacity-20"></div>
                                <CheckCircle2 size={32} className="text-emerald-500" />
                            </div>
                            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Signing you in...</h2>
                        </div>
                    </div>
                )}

                {/* Tabs Segmented Control */}
                <div className="flex p-1 bg-slate-100/80 dark:bg-slate-800/80 rounded-2xl mb-8 relative border border-slate-200/50 dark:border-slate-700/50">
                    <button 
                        onClick={() => { setIsLogin(true); setError(""); setTouched({}); }} 
                        className={`flex-1 relative z-10 py-2.5 text-[14px] font-bold rounded-xl transition-all duration-200 ${isLogin ? 'text-slate-900 dark:text-white shadow-sm bg-white dark:bg-slate-700' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                        Sign In
                    </button>
                    <button 
                        onClick={() => { setIsLogin(false); setError(""); setTouched({}); }} 
                        className={`flex-1 relative z-10 py-2.5 text-[14px] font-bold rounded-xl transition-all duration-200 ${!isLogin ? 'text-slate-900 dark:text-white shadow-sm bg-white dark:bg-slate-700' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Saved Account Notice */}
                {isLogin && savedEmail && (
                    <div className="flex items-center justify-between p-3.5 rounded-2xl mb-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm animate-fade-in-up">
                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                                <UserIcon size={16} />
                            </div>
                            <span className="font-semibold truncate max-w-[200px]">{savedEmail}</span>
                        </div>
                        <button onClick={() => { setSavedEmail(""); setEmail(""); localStorage.removeItem("taskspro_remembered_email"); }}
                            className="text-[12px] font-bold text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-colors uppercase tracking-wider px-2 py-1 rounded-md hover:bg-red-50 dark:hover:bg-red-500/10">
                            Clear
                        </button>
                    </div>
                )}

                {/* Global Error Banner */}
                {error && (
                    <div className="mb-6 p-4 rounded-2xl bg-red-50/50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-start gap-3 animate-fade-in-up">
                        <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                        <p className="text-[13px] font-semibold text-red-700 dark:text-red-400 mt-[2px]">{error}</p>
                    </div>
                )}

                <form className="space-y-6" onSubmit={handleAuth}>
                    
                    {/* Role Selection (Signup Only) - Grid Layout */}
                    {!isLogin && (
                        <div className="mb-8 animate-fade-in-up">
                            <label className="block text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Choose your role</label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {ROLES.map(r => (
                                    <button 
                                        key={r.id} 
                                        type="button" 
                                        onClick={() => setRole(r.id)}
                                        className={`flex flex-col items-center sm:items-start text-left gap-2.5 p-4 rounded-2xl border-2 transition-all duration-200 outline-none
                                            ${role === r.id
                                                ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-500/10 shadow-sm shadow-primary-500/10 scale-[1.02]'
                                                : 'border-slate-200/70 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-transparent hover:bg-slate-50/50 dark:hover:bg-slate-800/30'
                                            }
                                        `}
                                    >
                                        <div className={`p-2 rounded-xl transition-colors ${role === r.id ? 'bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                                            {r.icon}
                                        </div>
                                        <div className="text-center sm:text-left">
                                            <div className={`font-extrabold text-[14px] ${role === r.id ? 'text-primary-700 dark:text-primary-300' : 'text-slate-800 dark:text-slate-200'}`}>
                                                {r.label}
                                            </div>
                                            <div className={`text-[12px] leading-tight mt-1 font-medium ${role === r.id ? 'text-primary-600/80 dark:text-primary-400/80' : 'text-slate-500 dark:text-slate-500'}`}>
                                                {r.desc}
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="space-y-5">
                        {/* Full Name (Signup Only) */}
                        {!isLogin && (
                            <div className="animate-fade-in-up">
                                <label className="block text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                <div className="relative">
                                    <UserIcon size={18} className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${focusedField === 'name' ? 'text-primary-500' : 'text-slate-400'}`} />
                                    <input 
                                        ref={nameRef}
                                        type="text" 
                                        value={name} 
                                        onChange={e => setName(e.target.value)} 
                                        onFocus={() => setFocusedField('name')} 
                                        onBlur={() => handleBlur('name')}
                                        className={`w-full bg-slate-50/50 dark:bg-slate-900/50 border text-slate-900 dark:text-white text-[15px] font-medium rounded-xl py-3 pl-[42px] pr-4 outline-none transition-all ${ringClass('name')}`}
                                        placeholder="Jane Doe" 
                                    />
                                </div>
                                {getFieldError('name') && <p className="text-[12px] text-red-500 mt-2 font-semibold flex items-center gap-1.5"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{getFieldError('name')}</p>}
                            </div>
                        )}

                        {/* Email */}
                        <div className="animate-fade-in-up" style={{ animationDelay: isLogin ? '0ms' : '50ms' }}>
                            <label className="block text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-2">Work Email</label>
                            <div className="relative">
                                <Mail size={18} className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${focusedField === 'email' ? 'text-primary-500' : 'text-slate-400'}`} />
                                <input 
                                    ref={emailRef} 
                                    type="email" 
                                    value={email} 
                                    onChange={e => setEmail(e.target.value)} 
                                    onFocus={() => setFocusedField('email')} 
                                    onBlur={() => handleBlur('email')}
                                    className={`w-full bg-slate-50/50 dark:bg-slate-900/50 border text-slate-900 dark:text-white text-[15px] font-medium rounded-xl py-3 pl-[42px] pr-4 outline-none transition-all ${ringClass('email')}`}
                                    placeholder="you@university.edu" 
                                />
                            </div>
                            {getFieldError('email') && <p className="text-[12px] text-red-500 mt-2 font-semibold flex items-center gap-1.5"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{getFieldError('email')}</p>}
                        </div>

                        {/* Password */}
                        <div className="animate-fade-in-up" style={{ animationDelay: isLogin ? '50ms' : '100ms' }}>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-[13px] font-bold text-slate-700 dark:text-slate-300">Password</label>
                                {isLogin && (
                                    <button type="button" className="text-[12px] font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                                        Forgot password?
                                    </button>
                                )}
                            </div>
                            <div className="relative">
                                <Lock size={18} className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${focusedField === 'password' ? 'text-primary-500' : 'text-slate-400'}`} />
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    value={password} 
                                    onChange={e => setPassword(e.target.value)} 
                                    onFocus={() => setFocusedField('password')} 
                                    onBlur={() => handleBlur('password')}
                                    className={`w-full bg-slate-50/50 dark:bg-slate-900/50 border text-slate-900 dark:text-white text-[15px] font-medium rounded-xl py-3 pl-[42px] pr-12 outline-none transition-all ${ringClass('password')}`}
                                    placeholder="Min. 6 characters" 
                                />
                                <button 
                                    type="button" 
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {getFieldError('password') && <p className="text-[12px] text-red-500 mt-2 font-semibold flex items-center gap-1.5"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{getFieldError('password')}</p>}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        disabled={loading || (Object.keys(touched).length > 0 && !isFormValid())}
                        className="w-full mt-2 flex justify-center items-center gap-2 py-3.5 px-4 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-600/50 disabled:cursor-not-allowed rounded-xl font-bold text-[15px] text-white transition-all duration-200 outline-none focus:ring-4 focus:ring-primary-500/20 active:scale-[0.98] shadow-sm shadow-primary-500/20"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                <span>Please wait...</span>
                            </>
                        ) : isLogin ? (
                            <>Sign In <ChevronRight size={18} className="opacity-80" /></>
                        ) : (
                            <>Create Account <ChevronRight size={18} className="opacity-80" /></>
                        )}
                    </button>
                    
                    {/* Google Sign In (Primary Only) */}
                    <button 
                        type="button"
                        onClick={handleGoogleSignIn} 
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 text-[15px] font-bold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                    >
                        <svg className="h-5 w-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>
                    
                </form>

            </div>

            {/* Minimal Trust Indicators below card */}
            <div className="flex justify-center items-center gap-6 mt-8 z-10 animate-fade-in-up">
                {[
                    { icon: <LockKeyhole size={14} />, text: "Secure login" },
                    { icon: <ShieldCheck size={14} />, text: "Data encrypted" },
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide uppercase text-slate-500 dark:text-slate-500">
                        {item.icon}
                        <span>{item.text}</span>
                    </div>
                ))}
            </div>

            {/* Terms / Privacy Links */}
            <p className="mt-8 text-center text-[12px] font-medium text-slate-500 dark:text-slate-500 z-10">
                By signing up, you agree to our <button className="font-bold underline text-slate-600 dark:text-slate-400 hover:text-primary-600">Terms</button> & <button className="font-bold underline text-slate-600 dark:text-slate-400 hover:text-primary-600">Policy</button>
            </p>

        </div>
    );
}
