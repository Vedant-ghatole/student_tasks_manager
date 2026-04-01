"use client";

import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
    startOnLoad: true,
    theme: 'default',
    securityLevel: 'loose',
    logLevel: 5
});

export default function Mermaid({ chart }) {
    const mermaidRef = useRef(null);

    useEffect(() => {
        if (mermaidRef.current && chart) {
            mermaid.contentLoaded();
            try {
                mermaid.render(`mermaid-${Date.now()}`, chart).then((result) => {
                    mermaidRef.current.innerHTML = result.svg;
                });
            } catch (error) {
                console.error("Mermaid parsing error:", error);
            }
        }
    }, [chart]);

    return <div ref={mermaidRef} className="mermaid flex justify-center w-full" />;
}
