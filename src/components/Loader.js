"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const LOADING_MESSAGES = [
    "Preparing your workspace...",
    "Syncing your data...",
    "Loading your dashboard...",
    "Almost ready...",
];

export default function Loader({ message, onFinish }) {
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);
    const [msgIdx, setMsgIdx] = useState(0);
    const { theme, systemTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    
    // We only need the callback ref to ensure latest is called
    const onFinishRef = useRef(onFinish);

    useEffect(() => {
        onFinishRef.current = onFinish;
    }, [onFinish]);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Simulated fluid loading easing
    useEffect(() => {
        let currentProgress = 0;
        let animationFrame;
        const totalDuration = 2000; // 2 seconds total minimal load
        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const rawProgress = (elapsed / totalDuration);
            // Ease out cubic
            const easedProgress = 1 - Math.pow(1 - rawProgress, 3);
            currentProgress = Math.min(easedProgress * 100, 100);
            
            setProgress(currentProgress);

            if (currentProgress < 100) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setFadeOut(true);
                setTimeout(() => {
                    if (onFinishRef.current) onFinishRef.current();
                }, 400); // Wait for fade out
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, []);

    // Cycle messages based on progress
    useEffect(() => {
        if (progress < 25) setMsgIdx(0);
        else if (progress < 50) setMsgIdx(1);
        else if (progress < 80) setMsgIdx(2);
        else setMsgIdx(3);
    }, [progress]);

    // Fallback static mount background to prevent extreme flashes, although next-themes should handle it.
    if (!mounted) {
        return <div className="fixed inset-0 z-[200] bg-slate-50 dark:bg-[#020617]" />;
    }

    return (
        <div className={`fixed inset-0 z-[200] flex flex-col items-center justify-center transition-opacity duration-500 ease-in-out bg-slate-50 dark:bg-[#020617] ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            
            {/* Minimal Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-500/10 dark:bg-primary-500/15 blur-[100px] rounded-full pointer-events-none z-0"></div>

            <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-sm px-6">
                
                {/* Logo Area */}
                <div className="flex flex-col items-center gap-4 animate-fade-in-up">
                    <div className="h-14 w-14 bg-gradient-to-br from-primary-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-white/20 w-1/2 -translate-x-full group-hover:translate-x-[250%] transition-transform duration-1000 skew-x-12"></div>
                        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                        </svg>
                    </div>
                </div>

                {/* Loading Content */}
                <div className="w-full space-y-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    
                    {/* Progress Bar Container */}
                    <div className="h-1.5 w-full bg-slate-200/60 dark:bg-slate-800/60 rounded-full overflow-hidden relative shadow-inner">
                        {/* Shimmer/Fill */}
                        <div 
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-600 to-indigo-500 dark:from-primary-500 dark:to-indigo-400 transition-all duration-75 ease-out rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                            style={{ width: `${progress}%` }}
                        >
                            <div className="absolute inset-0 bg-white/30 dark:bg-white/20 w-1/2 blur-[2px] -skew-x-12 animate-shimmer"></div>
                        </div>
                    </div>

                    {/* Status Text & Percentage */}
                    <div className="flex justify-between items-center text-[13px] font-medium">
                        <span className="text-slate-500 dark:text-slate-400 transition-colors">
                            {message || LOADING_MESSAGES[msgIdx]}
                        </span>
                        <span className="text-slate-700 dark:text-slate-300 tabular-nums">
                            {Math.round(progress)}%
                        </span>
                    </div>
                </div>
                
            </div>
        </div>
    );
}
