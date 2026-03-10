"use client";
import { useState } from "react";
import { motion } from "framer-motion";

interface Node { id: string; label: string; sub: string; color: string; x: number; y: number; }

const nodes: Node[] = [
  { id: "tg1", label: "Telegram", sub: "Trigger", color: "#229ED9", x: 20, y: 80 },
  { id: "cc", label: "Claude Code", sub: "Orchestrator", color: "#10B981", x: 175, y: 80 },
  { id: "oai", label: "OpenAI", sub: "Story Expand", color: "#74AA9C", x: 350, y: 30 },
  { id: "grq", label: "Groq", sub: "Scope Filter", color: "#F97316", x: 350, y: 130 },
  { id: "agt", label: "Agent Teams", sub: "Feature Build", color: "#6366F1", x: 530, y: 30 },
  { id: "ral", label: "Ralph Loop", sub: "QA & Fix", color: "#10B981", x: 530, y: 130 },
  { id: "shp", label: "GitHub+Vercel", sub: "Ship", color: "#09090B", x: 710, y: 80 },
  { id: "tg2", label: "Telegram", sub: "Report", color: "#229ED9", x: 885, y: 80 },
];
const W = 130, H = 50;
const edges: [string,string][] = [["tg1","cc"],["cc","oai"],["cc","grq"],["oai","agt"],["grq","ral"],["agt","shp"],["ral","shp"],["shp","tg2"]];

export function ArchitectureFlow() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div style={{ background: "#FAFAFA", border: "1px solid #E4E4E7", borderRadius: 12, padding: "28px 16px", overflowX: "auto", boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}>
      <svg width={1040} height={210} style={{ display: "block", margin: "0 auto" }}>
        <defs>
          <marker id="arw" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#D4D4D8" /></marker>
          <marker id="arwg" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#10B981" /></marker>
          {nodes.map(n => (
            <filter key={n.id} id={`glow-${n.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feFlood floodColor={n.color} floodOpacity="0.3" />
              <feComposite in2="blur" operator="in" />
              <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          ))}
        </defs>
        {edges.map(([fi, ti], i) => {
          const f = nodes.find(n => n.id === fi)!, t = nodes.find(n => n.id === ti)!;
          const x1=f.x+W/2, y1=f.y+H/2, x2=t.x+W/2, y2=t.y+H/2, mx=(x1+x2)/2;
          const d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
          const active = hovered === fi || hovered === ti;
          return <g key={i}>
            <path d={d} fill="none" stroke="#E4E4E7" strokeWidth={1.5} markerEnd="url(#arw)" />
            <motion.path d={d} fill="none" stroke="#10B981" strokeWidth={active ? 2 : 1.5}
              strokeDasharray="6 4" markerEnd="url(#arwg)" opacity={active ? 1 : 0.5}
              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: active ? 1 : 0.5 }}
              transition={{ duration: 1, delay: i * 0.1 }} />
          </g>;
        })}
        {nodes.map((n, i) => {
          const isHov = hovered === n.id;
          return (
            <motion.g key={n.id} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 280, damping: 22 }}
              onMouseEnter={() => setHovered(n.id)} onMouseLeave={() => setHovered(null)}
              style={{ cursor: "pointer" }}>
              <rect x={n.x} y={n.y} width={W} height={H} rx={8} fill="white"
                stroke={isHov ? n.color : "#E4E4E7"} strokeWidth={isHov ? 2 : 1}
                filter={isHov ? `url(#glow-${n.id})` : undefined} />
              <text x={n.x+W/2} y={n.y+20} textAnchor="middle" fill={isHov ? n.color : "#27272A"} fontSize={11} fontWeight={700}
                style={{ fontFamily: "var(--font-geist-sans)" }}>{n.label}</text>
              <text x={n.x+W/2} y={n.y+35} textAnchor="middle" fill="#71717A" fontSize={9.5}
                style={{ fontFamily: "var(--font-geist-sans)" }}>{n.sub}</text>
              {isHov && (
                <rect x={n.x} y={n.y} width={W} height={H} rx={8} fill="transparent"
                  stroke={n.color} strokeWidth={2} strokeOpacity={0.3} />
              )}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
