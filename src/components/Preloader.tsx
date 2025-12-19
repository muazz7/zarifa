import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
    onComplete: () => void;
}

export const Preloader = ({ onComplete }: PreloaderProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [textVisible, setTextVisible] = useState(false);
    const [progress, setProgress] = useState(0);

    // Use refs for animation state to avoid re-running effects
    const isTurboRef = useRef(false);
    const speedRef = useRef(20);
    const starsRef = useRef<any[]>([]);
    const requestRef = useRef<number>(0);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Auto-load Timer
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isTurboRef.current) {
                startTurbo();
            }
        }, 8000);

        return () => clearTimeout(timer);
    }, []);

    // Text Reveal
    useEffect(() => {
        setTimeout(() => setTextVisible(true), 500);
    }, []);

    // Initialize Stars and Animation Loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = canvas.width = window.innerWidth;
        let h = canvas.height = window.innerHeight;

        class Star {
            x: number;
            y: number;
            z: number;
            pz: number;

            constructor() {
                this.x = Math.random() * w - w / 2;
                this.y = Math.random() * h - h / 2;
                this.z = Math.random() * w;
                this.pz = this.z;
            }

            update(speed: number) {
                this.z = this.z - speed;
                if (this.z < 1) {
                    this.z = w;
                    this.x = Math.random() * w - w / 2;
                    this.y = Math.random() * h - h / 2;
                    this.pz = this.z;
                }
            }
        }

        // Initialize stars only once
        if (starsRef.current.length === 0) {
            starsRef.current = Array.from({ length: 800 }, () => new Star());
        }

        const draw = () => {
            ctx.fillStyle = '#050505';
            ctx.fillRect(0, 0, w, h);

            // Interpolate speed based on turbo state
            const targetSpeed = isTurboRef.current ? 50 : 2;
            speedRef.current += (targetSpeed - speedRef.current) * 0.05;

            const cx = w / 2;
            const cy = h / 2;

            starsRef.current.forEach(star => {
                star.update(speedRef.current);

                let x = (star.x / star.z) * w + cx;
                let y = (star.y / star.z) * h + cy;

                const prevZ = star.z + speedRef.current * 1.5;
                let px = (star.x / prevZ) * w + cx;
                let py = (star.y / prevZ) * h + cy;

                if (x >= 0 && x <= w && y >= 0 && y <= h) {
                    ctx.beginPath();
                    ctx.moveTo(px, py);
                    ctx.lineTo(x, y);

                    const alpha = 1 - star.z / w;
                    ctx.lineWidth = (1 - star.z / w) * (isTurboRef.current ? 3 : 1);
                    ctx.strokeStyle = isTurboRef.current
                        ? `rgba(176, 38, 255, ${alpha})`
                        : `rgba(255, 255, 255, ${alpha})`;

                    ctx.stroke();
                }
            });

            requestRef.current = requestAnimationFrame(draw);
        };

        draw();

        const handleResize = () => {
            if (canvasRef.current) {
                w = canvasRef.current.width = window.innerWidth;
                h = canvasRef.current.height = window.innerHeight;
                // Optionally reset stars to cover new area? 
                // Existing stars will flow, new spawns will cover w/h
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const startTurbo = () => {
        isTurboRef.current = true;

        // Animate progress
        let p = 0;
        const interval = setInterval(() => {
            p += 2; // reaches 100 in roughly 1.5s (50 steps * 30ms = 1500)
            setProgress(Math.min(p, 100));
        }, 30);

        timerRef.current = setTimeout(() => {
            clearInterval(interval);
            onComplete();
        }, 1500);

        // Store interval to clear it if needed? 
        // We can attach it to the timerRef object or another ref if strictly needed,
        // but clearing the timeout is the critical part for functionality.
        // For visual reset, we need to clear interval.
        (timerRef.current as any).progressInterval = interval;
    };

    const stopTurbo = () => {
        isTurboRef.current = false;
        setProgress(0);
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            clearInterval((timerRef.current as any).progressInterval);
        }
    };

    return (
        <motion.div
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
            />

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center pointer-events-none px-4">
                {textVisible && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-white text-3xl md:text-5xl font-bold tracking-widest uppercase font-display drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]"
                    >
                        <div className="mb-2">Approaching Zarifa...</div>
                        <div className="text-neon-blue">Buckle Up!</div>
                    </motion.div>
                )}
            </div>

            <div className="absolute bottom-12 z-[200]">
                <motion.button
                    className="group relative px-8 py-4 bg-black/40 backdrop-blur-md rounded-full border border-white/20 overflow-hidden"
                    onMouseDown={startTurbo}
                    onMouseUp={stopTurbo}
                    onMouseLeave={stopTurbo}
                    onTouchStart={startTurbo}
                    onTouchEnd={stopTurbo}
                    whileTap={{ scale: 0.95 }}
                >
                    {/* Progress Bar Background */}
                    <div
                        className="absolute inset-0 bg-neon-purple/20 transition-all duration-75 ease-linear"
                        style={{ width: `${progress}%` }}
                    />

                    <span className="relative z-10 text-white font-mono text-sm tracking-[0.2em] group-hover:text-neon-blue transition-colors">
                        {progress > 0 ? "INITIALIZING..." : "CLICK & HOLD TO ENTER"}
                    </span>
                </motion.button>
            </div>
        </motion.div>
    );
};
