"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    alpha: number;
    rotation: number;
    phase: number;
}

// Antigravity gradient transition: Yellow/Orange (0%) -> Red/Pink (50%) -> Blue/Purple (100%)
function getAntigravityColor(progress: number): string {
    if (progress < 0.5) {
        // Interpolate between Yellow (#FBBC05) and Red (#EA4335)
        const p = progress * 2;
        const r = Math.round(251 + (234 - 251) * p);
        const g = Math.round(188 + (67 - 188) * p);
        const b = Math.round(5 + (53 - 5) * p);
        return `${r},${g},${b}`;
    } else {
        // Interpolate between Red (#EA4335) and Blue (#4285F4)
        const p = (progress - 0.5) * 2;
        const r = Math.round(234 + (66 - 234) * p);
        const g = Math.round(67 + (133 - 67) * p);
        const b = Math.round(53 + (244 - 53) * p);
        return `${r},${g},${b}`;
    }
}

export function ParticleCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: -9999, y: -9999 });
    const particlesRef = useRef<Particle[]>([]);
    const animFrameRef = useRef<number>(0);
    const containerRef = useRef<HTMLDivElement>(null);

    const initParticles = useCallback((width: number, height: number) => {
        const count = Math.min(Math.max(Math.floor((width * height) / 1800), 200), 750);
        const particles: Particle[] = [];

        for (let i = 0; i < count; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            particles.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 1,
                color: getAntigravityColor(x / width),
                alpha: Math.random() * 0.4 + 0.1,
                rotation: Math.random() * Math.PI * 2,
                phase: Math.random() * Math.PI * 2,
            });
        }
        particlesRef.current = particles;
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        const resize = () => {
            const rect = container.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
            initParticles(rect.width, rect.height);
        };

        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(container);

        const onMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouseRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            };
        };

        const onMouseLeave = () => {
            mouseRef.current = { x: -9999, y: -9999 };
        };

        window.addEventListener("mousemove", onMouseMove);
        container.addEventListener("mouseleave", onMouseLeave);

        const draw = () => {
            const w = canvas.width / (window.devicePixelRatio || 1);
            const h = canvas.height / (window.devicePixelRatio || 1);
            ctx.clearRect(0, 0, w, h);

            const mx = mouseRef.current.x;
            const my = mouseRef.current.y;
            const particles = particlesRef.current;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                // 1. Ambient motion (Faster)
                p.phase += 0.015;
                p.vx += Math.cos(p.phase) * 0.008;
                p.vy += Math.sin(p.phase * 0.8) * 0.008;

                // 2. Mouse gravity/swirl (Stronger Forces)
                if (mx > -1000) {
                    const dx = mx - p.x;
                    const dy = my - p.y;
                    const distSq = dx * dx + dy * dy;
                    const dist = Math.sqrt(distSq);

                    if (dist < 500) { 
                        const force = (500 - dist) / 500;
                        const proximityMult = dist < 100 ? 1.5 : 1.0; // Boost force when very close

                        // Gravitational pull (Increased for more "snap")
                        p.vx += (dx / dist) * force * 0.4 * proximityMult;
                        p.vy += (dy / dist) * force * 0.4 * proximityMult;

                        // Swirl effect (Aggressive swirl)
                        const angle = Math.atan2(dy, dx);
                        p.vx += Math.cos(angle + Math.PI / 2) * force * 0.5 * proximityMult;
                        p.vy += Math.sin(angle + Math.PI / 2) * force * 0.5 * proximityMult;
                    }

                }

                // 3. Update position
                p.x += p.vx;
                p.y += p.vy;

                // 4. Damping (Reduced friction to maintain speed longer, from 0.95 to 0.97)
                p.vx *= 0.97;
                p.vy *= 0.97;


                // 5. Wrap/Reflect edges
                if (p.x < 0) { p.x = 0; p.vx *= -1; }
                if (p.x > w) { p.x = w; p.vx *= -1; }
                if (p.y < 0) { p.y = 0; p.vy *= -1; }
                if (p.y > h) { p.y = h; p.vy *= -1; }

                // 6. Color update based on X
                p.color = getAntigravityColor(p.x / w);

                // 7. Render as elongated "pill"
                const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                // Orientation matches velocity
                const angle = Math.atan2(p.vy, p.vx);
                // Size expands slightly with speed
                const length = p.size * (3 + Math.min(speed * 2, 8));
                const thickness = p.size;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(angle);

                // Gradient for the individual dash
                const grad = ctx.createLinearGradient(-length / 2, 0, length / 2, 0);
                grad.addColorStop(0, `rgba(${p.color}, 0)`);
                grad.addColorStop(0.5, `rgba(${p.color}, ${p.alpha})`);
                grad.addColorStop(1, `rgba(${p.color}, ${p.alpha * 1.5})`);

                ctx.beginPath();
                ctx.moveTo(-length / 2, 0);
                ctx.lineTo(length / 2, 0);
                ctx.strokeStyle = grad;
                ctx.lineWidth = thickness;
                ctx.lineCap = "round";
                ctx.stroke();

                // Small glow head for faster particles
                if (speed > 0.5) {
                    ctx.beginPath();
                    ctx.arc(length / 2, 0, thickness * 0.8, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${p.color}, ${p.alpha * 0.8})`;
                    ctx.fill();
                }

                ctx.restore();
            }

            animFrameRef.current = requestAnimationFrame(draw);
        };

        animFrameRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animFrameRef.current);
            window.removeEventListener("mousemove", onMouseMove);
            container.removeEventListener("mouseleave", onMouseLeave);
            ro.disconnect();
        };
    }, [initParticles]);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                zIndex: 0,
                overflow: "hidden",
                opacity: 0.9,
            }}
        >
            <canvas
                ref={canvasRef}
                style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                }}
            />
        </div>
    );
}

