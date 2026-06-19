"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Bus } from "lucide-react";

/**
 * HeroVisual — composicao editorial animada.
 * Constelacao do Cuidado: sun + orbits + van + children.
 * Integra com o fundo Aurora do Hero e usa tokens v2.0
 * (hairline borders, display numerics, glass-aurora-dark).
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto h-[520px] w-full max-w-md sm:h-[600px]">
      {/* Composicao SVG — fill the cell */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.21, 0.6, 0.35, 1] }}
        className="absolute inset-0"
      >
        <HeroSvg />
      </motion.div>

      {/* Callout 01 — cobertura (topo) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.7, ease: [0.21, 0.6, 0.35, 1] }}
        className="absolute right-0 top-8 w-[168px] border-t border-l border-ink-900/15 bg-bone-50/70 p-4 backdrop-blur-md"
      >
        <p className="editorial-eyebrow text-aurora-emerald">
          <span className="mr-2 inline-block h-1 w-1 rounded-full bg-aurora-mint align-middle" />
          Em rota
        </p>
        <p className="mt-2 font-display text-3xl font-numeric text-ink-900">
          98<span className="text-aurora-emerald">%</span>
        </p>
        <p className="mt-1 text-[11px] leading-tight text-ink-500">
          cobertura no trimestre
        </p>
      </motion.div>

      {/* Callout 02 — biosseguranca (esquerda) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.7, ease: [0.21, 0.6, 0.35, 1] }}
        className="absolute -left-2 bottom-20 w-[210px] border-t border-l border-ink-900/15 bg-bone-50/70 p-4 backdrop-blur-md sm:left-0"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-aurora-cyan" />
          <p className="editorial-eyebrow">Biosseguranca</p>
        </div>
        <p className="mt-2 font-display text-2xl font-numeric text-ink-900">
          8<span className="text-ink-300">/8</span>
        </p>
        <p className="mt-1 text-[11px] leading-tight text-ink-500">
          itens concluidos — protocolo CFO + ANVISA
        </p>
      </motion.div>

      {/* Callout 03 — van ativa (base, horizontal) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7, ease: [0.21, 0.6, 0.35, 1] }}
        className="absolute bottom-2 left-1/2 flex w-[220px] -translate-x-1/2 items-center gap-3 border-t border-l border-ink-900/15 bg-bone-50/70 px-4 py-3 backdrop-blur-md"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-night-950 text-aurora-mint">
          <Bus className="h-3.5 w-3.5" />
        </span>
        <div className="flex-1">
          <p className="editorial-eyebrow">Van ativa</p>
          <p className="text-[12px] font-semibold leading-tight text-ink-900">
            E.M. Prof. Maria Helena
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------
   SVG puro, original. Constelacao do Cuidado (v2.0 — paleta night/aurora)
   ------------------------------------------------------------------ */
function HeroSvg() {
  return (
    <svg
      viewBox="0 0 800 800"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label="Composicao simbolizando cuidado em saude bucal"
    >
      <defs>
        {/* Sol central — gradiente aurora (cyan -> mint) */}
        <radialGradient id="hvSunGrad" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ecfeff" stopOpacity="1" />
          <stop offset="35%" stopColor="#5eead4" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#06b6d4" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0e7490" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="hvSunCore" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#a7f3d0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0e7490" stopOpacity="0.85" />
        </radialGradient>

        {/* Van — night ink gradient */}
        <linearGradient id="hvVanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#050b17" />
        </linearGradient>

        <linearGradient id="hvWin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#5eead4" stopOpacity="0.75" />
        </linearGradient>

        <radialGradient id="hvWarm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>

        <filter id="hvGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>

        <filter id="hvShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#050b17" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Background grain dots (editorial texture) */}
      <g fill="#0b0f1a" opacity="0.08">
        {Array.from({ length: 28 }).map((_, i) => {
          const x = (i * 73) % 800;
          const y = (i * 137) % 800;
          return <circle key={i} cx={x} cy={y} r={1.0 + (i % 3) * 0.4} />;
        })}
      </g>

      {/* Editorial corner marks (registration ticks) */}
      <g stroke="#0b0f1a" strokeWidth="1" opacity="0.4" fill="none">
        <path d="M 30 30 L 30 50 M 30 30 L 50 30" />
        <path d="M 770 30 L 770 50 M 770 30 L 750 30" />
        <path d="M 30 770 L 30 750 M 30 770 L 50 770" />
        <path d="M 770 770 L 770 750 M 770 770 L 750 770" />
      </g>

      {/* Decorative geometric shapes — thin, editorial */}
      <g opacity="0.5">
        <rect x="100" y="100" width="40" height="40" rx="12" fill="none" stroke="#0b0f1a" strokeWidth="1" transform="rotate(15 120 120)" />
        <rect x="650" y="120" width="32" height="32" rx="10" fill="none" stroke="#0b0f1a" strokeWidth="1" transform="rotate(-20 666 136)" />
        <line x1="80" y1="640" x2="140" y2="640" stroke="#0b0f1a" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="80" y1="650" x2="120" y2="650" stroke="#0b0f1a" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="660" y1="660" x2="720" y2="660" stroke="#0b0f1a" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="680" y1="670" x2="720" y2="670" stroke="#0b0f1a" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Orbits (static, decorative) */}
      <g transform="translate(400 400)">
        <circle r="190" fill="none" stroke="#0b0f1a" strokeWidth="1" strokeDasharray="2 8" opacity="0.35" />
        <circle r="260" fill="none" stroke="#0b0f1a" strokeWidth="1" strokeDasharray="1 12" opacity="0.22" />
        <circle r="320" fill="none" stroke="#0b0f1a" strokeWidth="1" strokeDasharray="3 16" opacity="0.16" />

        {/* Connection lines (dotted) from sun to selected nodes */}
        <g stroke="#0b0f1a" strokeWidth="1" strokeDasharray="2 6" opacity="0.4" fill="none">
          <line x1="0" y1="0" x2="-260" y2="-100" />
          <line x1="0" y1="0" x2="240" y2="-140" />
          <line x1="0" y1="0" x2="200" y2="180" />
        </g>
      </g>

      {/* Sun (program core) — breathing */}
      <g transform="translate(400 400)">
        <motion.g
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "0px", originY: "0px" }}
        >
          {/* Outer glow */}
          <motion.circle
            r="180"
            fill="url(#hvSunGrad)"
            filter="url(#hvGlow)"
            opacity="0.7"
            animate={{ r: [180, 188, 180] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Main sphere */}
          <motion.circle
            r="120"
            fill="url(#hvSunCore)"
            animate={{ r: [120, 124, 120] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Highlight */}
          <ellipse cx="-30" cy="-40" rx="50" ry="30" fill="white" opacity="0.35" />
          {/* Abstract smile mark */}
          <path
            d="M -22 8 Q 0 26 22 8"
            stroke="white"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity="0.95"
          />
          <circle cx="-12" cy="-8" r="2.2" fill="white" opacity="0.9" />
          <circle cx="12" cy="-8" r="2.2" fill="white" opacity="0.9" />
        </motion.g>
      </g>

      {/* Van orbitando */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "400px 400px" }}
      >
        <g transform="translate(590 400)">
          <g transform="rotate(90)">
            <ellipse cx="0" cy="22" rx="34" ry="5" fill="#050b17" opacity="0.18" filter="url(#hvGlow)" />
            <g filter="url(#hvShadow)">
              <path
                d="M -30 0 L -30 -22 Q -30 -28 -24 -28 L 18 -28 L 30 -38 Q 33 -42 38 -42 L 50 -42 Q 56 -42 58 -38 L 62 -28 L 68 -28 Q 72 -28 72 -22 L 72 0 Z"
                fill="url(#hvVanGrad)"
              />
              <path
                d="M 32 -36 L 56 -36 L 60 -28 L 32 -28 Z"
                fill="url(#hvWin)"
                opacity="0.95"
              />
              <rect x="-22" y="-22" width="34" height="14" rx="2" fill="url(#hvWin)" opacity="0.9" />
              <rect x="-10" y="-13" width="10" height="2.4" fill="#5eead4" opacity="0.95" />
              <rect x="-6.4" y="-16.6" width="2.4" height="10" fill="#5eead4" opacity="0.95" />
              <circle cx="64" cy="-10" r="2" fill="#fbbf24" />
              <circle cx="-18" cy="2" r="7" fill="#050b17" />
              <circle cx="50" cy="2" r="7" fill="#050b17" />
              <circle cx="-18" cy="2" r="2.4" fill="#5eead4" />
              <circle cx="50" cy="2" r="2.4" fill="#5eead4" />
            </g>
          </g>
        </g>
      </motion.g>

      {/* Children/school nodes (com entrada staggered) */}
      {[
        { x: 140, y: 300, glow: "url(#hvWarm)", main: "#f59e0b", ring: "#fffbeb", ringR: 4, mainR: 10, glowR: 22 },
        { x: 640, y: 260, glow: null, main: "#10b981", ring: "#ecfdf5", ringR: 3.5, mainR: 9, glowR: 18 },
        { x: 600, y: 580, glow: null, main: "#06b6d4", ring: "#ecfeff", ringR: 3.5, mainR: 10, glowR: 20 },
        { x: 180, y: 620, glow: null, main: "#0ea5e9", ring: "#f0f9ff", ringR: 3, mainR: 8, glowR: 16 },
        { x: 680, y: 420, glow: null, main: "#8b5cf6", ring: "#f5f3ff", ringR: 2.5, mainR: 7, glowR: 14 },
        { x: 120, y: 460, glow: null, main: "#5eead4", ring: "#ecfdf5", ringR: 2, mainR: 6, glowR: 12 },
      ].map((n, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.08, duration: 0.5, ease: [0.21, 0.6, 0.35, 1] }}
          style={{ originX: `${n.x}px`, originY: `${n.y}px` }}
        >
          {n.glow ? (
            <circle cx={n.x} cy={n.y} r={n.glowR} fill={n.glow} opacity="0.55" />
          ) : (
            <circle cx={n.x} cy={n.y} r={n.glowR} fill={n.main} opacity="0.22" />
          )}
          <circle cx={n.x} cy={n.y} r={n.mainR} fill={n.main} />
          <circle cx={n.x} cy={n.y} r={n.ringR} fill={n.ring} />
        </motion.g>
      ))}
    </svg>
  );
}
