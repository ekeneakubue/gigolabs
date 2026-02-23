"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "../_lib/utils";

const neuSm = "rgba(255,255,255,0.55) -3px -3px 6px 0px, rgba(94,104,121,0.3) 3px 3px 6px 0px";

export function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 500) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={cn(
                "fixed bottom-8 right-8 z-50 p-4 rounded-2xl transition-all duration-300 active:scale-95 group",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
            )}
            style={{
                background: "var(--background)",
                boxShadow: neuSm,
                color: "var(--foreground)"
            }}
            aria-label="Scroll to top"
        >
            <ArrowUp size={20} className="transition-transform group-hover:-translate-y-1" />
        </button>
    );
}
