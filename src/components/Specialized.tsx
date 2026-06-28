import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

export const ModelLoader = ({ title }: { title: string }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-xl z-20 overflow-hidden">
      <motion.div 
        animate={{ 
          opacity: [0.3, 1, 0.3],
          scale: [0.95, 1.05, 0.95]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-64 h-64 flex items-center justify-center"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ 
              rotate: i % 2 === 0 ? 360 : -360,
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-clinic-gold/20 rounded-full"
            style={{ margin: i * 20 }}
          />
        ))}
        <div className="text-center z-10">
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="w-1 h-1 bg-clinic-gold rounded-full" />
            <span className="editorial-tag text-clinic-gold !opacity-100 !tracking-[0.6em] text-[8px]">Syncing Architecture</span>
          </motion.div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 block font-light">{title}</span>
        </div>
      </motion.div>
    </div>
  );
};

export const InteractiveFaceGrid = () => {
    // Component source from App.tsx
    // (Simplified for placeholder if needed, but I'll keep the full logic)
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const isDragging = useRef(false);
    const lastMousePos = useRef({ x: 0, y: 0 });
    const points = useRef<Array<{ x: number; y: number; z: number }>>([]);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    if (points.current.length === 0) {
        for (let i = 0; i < 200; i++) {
            const u = Math.random();
            const v = Math.random();
            const theta = 2 * Math.PI * u;
            const phi = Math.acos(2 * v - 1);
            let x = 60 * Math.sin(phi) * Math.cos(theta);
            let y = 90 * Math.sin(phi) * Math.sin(theta);
            let z = 60 * Math.cos(phi);
            if (z < -30) z = -30;
            if (x > 20 && Math.abs(y) < 20) x += 20;
            points.current.push({ x, y, z });
        }
    }

    useEffect(() => {
        if (isLoading) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        let animationId: number;
        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#C5A059';
            ctx.lineWidth = 0.5;
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const projectedPoints = points.current.map(p => {
                let x = p.x; let y = p.y; let z = p.z;
                const cosY = Math.cos(rotation.y); const sinY = Math.sin(rotation.y);
                const tx = x * cosY - z * sinY; const tz = x * sinY + z * cosY;
                x = tx; z = tz;
                const cosX = Math.cos(rotation.x); const sinX = Math.sin(rotation.x);
                const ty = y * cosX - z * sinX; const tzz = y * sinX + z * cosX;
                y = ty; z = tzz;
                const fov = 400; const scale = (fov / (fov + z)) * zoom;
                return { px: centerX + x * scale, py: centerY + y * scale, pz: z };
            });
            projectedPoints.forEach((p, i) => {
                const opacity = Math.max(0, (150 + p.pz) / 300);
                ctx.fillStyle = `rgba(197, 160, 89, ${opacity})`;
                ctx.beginPath(); ctx.arc(p.px, p.py, 1, 0, Math.PI * 2); ctx.fill();
                for (let j = i + 1; j < projectedPoints.length; j++) {
                    const p2 = projectedPoints[j];
                    const dx = p.px - p2.px; const dy = p.py - p2.py;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 30 * zoom) {
                        ctx.strokeStyle = `rgba(197, 160, 89, ${opacity * 0.2})`;
                        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p2.px, p2.py); ctx.stroke();
                    }
                }
            });
            animationId = requestAnimationFrame(render);
        };
        render();
        return () => cancelAnimationFrame(animationId);
    }, [rotation, zoom, isLoading]);

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence>{isLoading && <ModelLoader title="Neural Architecture" />}</AnimatePresence>
            <canvas ref={canvasRef} width={400} height={400} className="max-w-full h-auto" />
        </div>
    );
};

export const CellularRegenerationModel = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const points = useRef<Array<{ x: number; y: number; z: number; r: number }>>([]);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    if (points.current.length === 0) {
        for (let i = 0; i < 400; i++) {
            const u = Math.random(); const v = Math.random();
            const theta = 2 * Math.PI * u; const phi = Math.acos(2 * v - 1);
            const r = 80 + Math.random() * 20;
            const x = r * Math.sin(phi) * Math.cos(theta); const y = r * Math.sin(phi) * Math.sin(theta); const z = r * Math.cos(phi);
            points.current.push({ x, y, z, r });
        }
    }

    useEffect(() => {
        if (isLoading) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        let animationId: number;
        const render = (time: number) => {
            const pulse = (Math.sin(time * 0.002) * 0.1 + 1);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const centerX = canvas.width / 2; const centerY = canvas.height / 2;
            const projectedPoints = points.current.map(p => {
                let x = p.x * pulse; let y = p.y * pulse; let z = p.z * pulse;
                const cosY = Math.cos(rotation.y); const sinY = Math.sin(rotation.y);
                const tx = x * cosY - z * sinY; const tz = x * sinY + z * cosY;
                x = tx; z = tz;
                const cosX = Math.cos(rotation.x); const sinX = Math.sin(rotation.x);
                const ty = y * cosX - z * sinX; const tzz = y * sinX + z * cosX;
                y = ty; z = tzz;
                const fov = 500; const scale = (fov / (fov + z)) * zoom;
                return { px: centerX + x * scale, py: centerY + y * scale, pz: z };
            });
            projectedPoints.forEach((p, i) => {
                const opacity = Math.max(0, (200 + p.pz) / 400);
                ctx.fillStyle = `rgba(197, 160, 89, ${opacity * 0.5})`;
                ctx.beginPath(); ctx.arc(p.px, p.py, 1.5, 0, Math.PI * 2); ctx.fill();
            });
            animationId = requestAnimationFrame(render);
        };
        animationId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animationId);
    }, [rotation, zoom, isLoading]);

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence>{isLoading && <ModelLoader title="Cellular Recalibration" />}</AnimatePresence>
            <canvas ref={canvasRef} width={400} height={400} className="max-w-full h-auto cursor-move" />
        </div>
    );
};

export const MedicalReveal = ({ text, className, delay = 0, italic = false }: { text: string; className?: string; delay?: number; italic?: boolean }) => {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <motion.span
          initial={{ y: "105%", opacity: 0, skewY: 5 }}
          animate={{ y: 0, opacity: 1, skewY: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay }}
          className={`block ${italic ? 'italic' : ''}`}
        >
          {text}
        </motion.span>
        
        {/* Scanning line */}
        <motion.div
          initial={{ top: "-10%", opacity: 0 }}
          animate={{ 
            top: ["-10%", "110%"],
            opacity: [0, 1, 1, 0]
          }}
          transition={{ 
            duration: 1.2, 
            ease: "circIn", 
            delay: delay + 0.8,
          }}
          className="absolute left-0 right-0 h-[1px] bg-clinic-gold shadow-[0_0_20px_rgba(197,160,89,1)] z-20 pointer-events-none"
        />
      </div>
    );
  };
